#!/bin/bash
# packages.sh: installs the packages the launcher asks a player of this distribution for, in a container as root. The
# list is read from launcher/core/builder.cpp (Builder::CheckSystem), so the Linux CI builds with what players get.
set -euo pipefail
SDK=$(realpath "$(dirname "$0")/../..")
. /etc/os-release
case " $ID ${ID_LIKE:-} " in
    *" debian "*|*" ubuntu "*) manager=apt ;;
    *" fedora "*|*" rhel "*)   manager=dnf ;;
    *" arch "*)                manager=pacman ;;
    *) echo "packages: no list for $ID" >&2; exit 1 ;;
esac
# command = "sudo <manager> install a b " "c d"; over several lines
command=$(sed -n "/command = \"sudo $manager /,/\";\$/p" "$SDK/launcher/core/builder.cpp" | grep -o '"[^"]*"' | tr -d '"\n')
read -ra words <<< "$command"
packages=()
for word in "${words[@]:3}"; do [[ $word == -* ]] || packages+=("$word"); done  # after "sudo <manager> install"
[ ${#packages[@]} -gt 10 ] || { echo "packages: the $manager list was not found in builder.cpp" >&2; exit 1; }
echo "$PRETTY_NAME: ${packages[*]}"
# (ca-certificates: a player's system has them, a container may not. libstdc++-static: for building the launcher itself,
# which players do not; Debian's and Arch's compilers bring that library along)
case $manager in
    apt) apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends ca-certificates "${packages[@]}" ;;
    dnf) dnf install -y --setopt=install_weak_deps=False libstdc++-static "${packages[@]}" ;;
    pacman) pacman -Syu --needed --noconfirm "${packages[@]}" ;;
esac
