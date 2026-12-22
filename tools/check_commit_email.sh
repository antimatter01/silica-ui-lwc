#!/bin/sh
# Pre-requisite for every commit, push and release: commits must carry the maintainer's
# email. The address is kept in this clone's git settings, not in the repo:
#   git config silica.email you@example.com
#
#   check_commit_email.sh identity       the author and committer of the next commit
#   check_commit_email.sh commits REV…   every commit in the given range (default: HEAD)
want=$(git config --get silica.email)
if [ -z "$want" ]; then
    echo "Commit email check: no address set. Run: git config silica.email <address>" >&2
    exit 1
fi
mode=${1:-commits}
[ $# -gt 0 ] && shift

if [ "$mode" = identity ]; then
    for who in GIT_AUTHOR_IDENT GIT_COMMITTER_IDENT; do
        got=$(git var $who | sed 's/.*<\(.*\)>.*/\1/')
        if [ "$got" != "$want" ]; then
            echo "Commit stopped: $who uses $got, expected $want." >&2
            echo "Fix it with: git config user.email $want" >&2
            exit 1
        fi
    done
    exit 0
fi

[ $# -eq 0 ] && set -- HEAD
log=$(git log --format='%h %ae %ce' "$@") || exit 1
bad=$(printf '%s\n' "$log" | awk -v want="$want" 'NF && ($2 != want || $3 != want)')
if [ -n "$bad" ]; then
    echo "Stopped: these commits do not use $want (commit, author, committer):" >&2
    printf '%s\n' "$bad" >&2
    exit 1
fi
echo "Commit emails OK"
