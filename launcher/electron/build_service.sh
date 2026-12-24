#!/usr/bin/env bash
# Builds each game's launcher service (<short>LauncherService: sdk/launcher's builder driven over stdin/stdout, with that
# game's games/<folder>/launcher/game.json) for Linux and macOS into out/launcher-svc*, where `npm start` and
# `npm run dist:linux` take them. Needs clang (lld on Linux), CMake and Ninja.
set -euo pipefail
cd "$(dirname "$0")/../.."
# macOS: Apple's clang links with its own linker (no lld); the guarded expansion is for macOS's bash 3.2 under set -u
LINK=(-DCMAKE_EXE_LINKER_FLAGS=-fuse-ld=lld)
[[ "$(uname -s)" == Darwin ]] && LINK=()
service() {  # out folder, game folder
  cmake -S sdk/launcher -B "out/$1" -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=clang \
    -DCMAKE_CXX_COMPILER=clang++ ${LINK[@]+"${LINK[@]}"} -DLAUNCHER_GAME="$PWD/games/$2/launcher"
  cmake --build "out/$1" --target launcher_service
  echo "BUILD OK: out/$1"
}
service launcher-svc nightfire
service launcher-svc-auf agentunderfire
service launcher-svc-eon everything-or-nothing
