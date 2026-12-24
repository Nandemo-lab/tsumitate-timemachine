# Sourced by existing bash run steps. Protect only this exact release PR and main pushes;
# the original commands, conditions and exit status are unchanged.
if [[ "${GITHUB_EVENT_NAME:-}" == "pull_request" && "${GITHUB_BASE_REF:-}" == "main" && "${GITHUB_HEAD_REF:-}" == "codex/final-main-integration-20261224" ]] || [[ "${GITHUB_EVENT_NAME:-}" == "push" && "${GITHUB_REF:-}" == "refs/heads/main" ]]; then
  umask 077
  mkdir -p "${RUNNER_TEMP:?}/tsum-private-ci"
  export GITHUB_STEP_SUMMARY="$(mktemp "$RUNNER_TEMP/tsum-private-ci/summary.XXXXXX")"
  exec >"$(mktemp "$RUNNER_TEMP/tsum-private-ci/step.XXXXXX")" 2>&1
fi
