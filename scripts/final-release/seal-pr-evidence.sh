#!/usr/bin/env bash
# Encrypt potentially historical-content-bearing CI artifacts, retaining all original tests.
set -euo pipefail
umask 077
mode="${1:?mode required}"
output="${2:?output required}"
shift 2
[[ "$mode" == "--allow-empty" || "$mode" == "--require-files" ]]
[[ "$output" == "${RUNNER_TEMP:?}/tsum-pr-evidence.cms" ]]
cert="$(dirname "$0")/transfer-recipient.pem"
[[ "$(sha256sum "$cert" | cut -d' ' -f1)" == "9bb322951bebea76d55e701824b565d7dddbde41ea236538eb620071f58d8fa3" ]]
archive="$(mktemp "$RUNNER_TEMP/tsum-pr-evidence.XXXXXX")"
sealed="$(mktemp "$RUNNER_TEMP/tsum-pr-sealed.XXXXXX")"
trap 'rm -f -- "$archive" "$sealed"' EXIT
paths=()
for item in "$@"; do
  [[ "$item" =~ ^[a-zA-Z0-9_.-]+/?$ && "$item" != "." && "$item" != ".." ]] || exit 1
  if [[ -e "$item" ]]; then paths+=("$item"); fi
done
if [[ ${#paths[@]} -eq 0 && "$mode" == "--require-files" ]]; then
  echo 'Required original evidence missing' >&2; exit 1
fi
if [[ ${#paths[@]} -gt 0 ]]; then
  tar -czf "$archive" -- "${paths[@]}" 2>/dev/null
else
  tar -czf "$archive" --files-from /dev/null
fi
openssl cms -encrypt -binary -aes-256-gcm -in "$archive" -outform DER -out "$sealed" "$cert" 2>/dev/null
openssl cms -cmsout -inform DER -in "$sealed" -noout 2>/dev/null
mv -- "$sealed" "$output"
echo 'Original evidence sealed successfully'
