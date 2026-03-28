# Handoff

## Current state
Round 1 builder implementation is complete. The app builds into `dist/`, the mechanical gate passes, and the static prototype covers homepage, discovery, detail, and methodology/trust flows.

## Active contract
Round 1 - MVP public prototype build.

## Last completed step
Built the static MVP, ran build/lint/tests/smoke successfully, and documented the remaining deployment/runtime sandbox blockers.

## Next recommended step
Run verifier review against the built app and files. If the verifier accepts the implementation, deploy `dist/` from an unrestricted environment to satisfy the public URL requirement.

## Blockers
- This sandbox blocks local HTTP port binding with `EPERM`, so `npm run start` cannot be exercised here.
- This sandbox has restricted network/deploy access, so no public URL could be created here.

## Files to read first
- build-log.md
- task-state.json
- current-contract.md
- dist/index.html
- dist/deals.html
- dist/detail.html
- dist/methodology.html

## Notes for a fresh session
The project is intentionally dependency-light: vanilla ES modules, CSS, and static HTML with a seeded March 27, 2026 fare dataset. Use `./init.sh` for the mechanical gate. Browser QA and public deployment both require an environment that allows HTTP serving.
