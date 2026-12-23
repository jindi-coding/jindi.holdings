#!/usr/bin/env bash
# Install as root-owned /usr/local/sbin/jindi-deploy. This script deploys only
# the latest commit from the fixed public main branch; it accepts no arguments.
set -Eeuo pipefail
if (( $# != 0 )); then exit 2; fi
exec 9>/run/lock/jindi-holdings-deploy.lock
flock -w 60 9
repo=https://github.com/jindi-coding/jindi.holdings.git
site=https://jindi.co.za
app=jindi-holdings
network=jindi-edge
work=$(mktemp -d /opt/jindi-release.XXXXXXXX)
probe="jindi-probe-$$"
backup="jindi-rollback-$$"
swapped=0
new_created=0
old_stopped=0
cleanup() {
  local status=$?
  trap - EXIT
  docker rm -f "$probe" >/dev/null 2>&1 || true
  if (( status != 0 && old_stopped == 1 )); then
    echo "Deployment failed; restoring the prior Jindi container."
    if (( new_created == 1 )); then docker rm -f "$app" >/dev/null 2>&1 || true; fi
    if (( swapped == 1 )); then docker rename "$backup" "$app"; fi
    docker start "$app"
  fi
  rm -rf -- "$work"
  exit "$status"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
docker network inspect "$network" >/dev/null
docker inspect "$app" >/dev/null
git clone --depth 1 --branch main --single-branch "$repo" "$work/source"
sha=$(git -C "$work/source" rev-parse HEAD)
image="jindi-holdings:$sha"
echo "Deploying main commit $sha"
docker build --build-arg NEXT_PUBLIC_SITE_URL="$site" --label "org.opencontainers.image.revision=$sha" -t "$image" "$work/source"

# Exercise the production image before replacing the existing container.
verify() {
  local container=$1
  docker exec "$container" node -e '
    (async () => {
      for (const [route, marker] of [["/", "Jindi Holdings"], ["/businesses/konke", "Konke"], ["/businesses/vettly", "Vettly"], ["/contact", "Contact"]]) {
        const response = await fetch("http://127.0.0.1:3003" + route, {redirect: "manual", signal: AbortSignal.timeout(5000)});
        const html = await response.text();
        if (response.status !== 200 || !html.includes("<main") || !html.includes(marker)) throw Error(route + " failed content or status check");
        console.log(route + " HTTP " + response.status);
      }
    })().catch(error => { console.error(error); process.exit(1); });
  '
}
wait_ready() {
  local container=$1
  for ((i=0;i<20;i++)); do
    if verify "$container"; then return 0; fi
    sleep 2
  done
  docker logs --tail 100 "$container" || true
  return 1
}
docker run -d --name "$probe" -e NODE_ENV=production -e NEXT_PUBLIC_SITE_URL="$site" "$image"
wait_ready "$probe"
docker rm -f "$probe" >/dev/null

# Retain the previous container until the new one is healthy and Caddy serves it.
docker stop --time 15 "$app"
old_stopped=1
docker rename "$app" "$backup"
swapped=1
new_created=1
docker run -d --name "$app" --restart unless-stopped -p 127.0.0.1:3003:3003 -e NODE_ENV=production -e NEXT_PUBLIC_SITE_URL="$site" "$image"
docker network connect "$network" "$app"
wait_ready "$app"
for route in / /businesses/konke /businesses/vettly /contact; do
  code=$(curl --silent --show-error --max-time 15 --resolve jindi.co.za:443:127.0.0.1 --output /dev/null --write-out '%{http_code}' "$site$route")
  [[ "$code" == 200 ]] || { echo "$route returned $code through Caddy"; exit 1; }
  echo "HTTPS $route: $code"
done
old_stopped=0
docker rm "$backup" >/dev/null || echo "Previous stopped container retained: $backup"
echo "Deployment completed: $sha"
