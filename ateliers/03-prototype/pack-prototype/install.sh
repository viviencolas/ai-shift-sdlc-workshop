#!/usr/bin/env bash
# AI SDLC — Installateur pack Atelier 3 Prototype
# Chaîne : Flow Mapper → Design Generator → Proto Builder
# Usage : bash install.sh [chemin/vers/projet]
set -euo pipefail

PACK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET="${1:-$PWD}"

echo "AI SDLC · Pack Atelier 3 Prototype"
echo "  Source : ${PACK_DIR}"
echo "  Cible  : ${TARGET}"

if [[ ! -d "${TARGET}" ]]; then
  echo "✗ Cible introuvable : ${TARGET}" >&2
  exit 1
fi

if [[ -e "${TARGET}/.cursor/mcp.json" ]]; then
  echo "! ${TARGET}/.cursor/mcp.json existe : il sera remplacé (sauvegardez-le si besoin)."
fi

mkdir -p "${TARGET}/.cursor/rules" "${TARGET}/.cursor/modes" \
         "${TARGET}/.cursor/skills" "${TARGET}/.cursor/agents"

cp -f "${PACK_DIR}/.cursor/rules/"*.mdc  "${TARGET}/.cursor/rules/"
cp -f "${PACK_DIR}/.cursor/modes/"*.json "${TARGET}/.cursor/modes/"
cp -f "${PACK_DIR}/.cursor/mcp.json"     "${TARGET}/.cursor/mcp.json"

for skill_dir in "${PACK_DIR}/skills/"*/; do
  name="$(basename "${skill_dir}")"
  mkdir -p "${TARGET}/.cursor/skills/${name}"
  cp -f "${skill_dir}SKILL.md" "${TARGET}/.cursor/skills/${name}/SKILL.md"
done

cp -f "${PACK_DIR}/agents/"*.md "${TARGET}/.cursor/agents/"

mkdir -p "${TARGET}/aisdlc/prototype/pivots" \
         "${TARGET}/aisdlc/prototype/examples" \
         "${TARGET}/aisdlc/prototype/guide" \
         "${TARGET}/aisdlc/prototype/design-system"
cp -f "${PACK_DIR}/pivots/"*          "${TARGET}/aisdlc/prototype/pivots/"
cp -f "${PACK_DIR}/examples/"*        "${TARGET}/aisdlc/prototype/examples/"
cp -f "${PACK_DIR}/guide/"*           "${TARGET}/aisdlc/prototype/guide/"
cp -f "${PACK_DIR}/design-system/"*   "${TARGET}/aisdlc/prototype/design-system/"

echo "✓ Rules Prototype    : ${TARGET}/.cursor/rules/aisdlc.prototype.*"
echo "✓ Modes Prototype    : ${TARGET}/.cursor/modes/aisdlc.prototype.*"
echo "✓ Skills (3)         : ${TARGET}/.cursor/skills/aisdlc-prototype-*"
echo "✓ Sous-agents (2)    : ${TARGET}/.cursor/agents/ (design-generator, proto-builder)"
echo "✓ MCP                : ${TARGET}/.cursor/mcp.json (Jira AS2)"
echo "✓ Pivots / exemples  : ${TARGET}/aisdlc/prototype/"
echo ""
echo "Ensuite :"
echo "  1. export ATLASSIAN_SITE_URL / ATLASSIAN_EMAIL / ATLASSIAN_API_TOKEN"
echo "  2. cursor ${TARGET}"
echo "  3. Composer → mode aisdlc.prototype.flow-mapper, puis design-generator, puis proto-builder"
