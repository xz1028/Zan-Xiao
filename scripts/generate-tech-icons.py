"""Generate inline React icons from the pinned, locally retained Devicon SVGs."""
from pathlib import Path
from html import escape
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src/assets/tech-icons"
NAMES = {"numpy": "NumpyBrandIcon", "pandas": "PandasBrandIcon", "vuejs": "VueBrandIcon", "git": "GitBrandIcon", "cplusplus": "CppBrandIcon", "matlab": "MatlabBrandIcon"}
TAGS = {"svg", "path", "g", "defs", "linearGradient", "stop", "polygon", "rect", "circle"}
ATTRIBUTES = {"stop-color": "stopColor", "stop-opacity": "stopOpacity", "fill-rule": "fillRule", "clip-rule": "clipRule", "stroke-width": "strokeWidth"}


def render(node, root=False):
    tag = node.tag.rsplit("}", 1)[-1]
    assert tag in TAGS, tag
    attributes = []
    for key, value in node.attrib.items():
        assert not key.lower().startswith("on") and key not in {"style", "href"}, key
        assert "url(" not in value or value.startswith("url(#"), value
        attributes.append(f'{ATTRIBUTES.get(key, key)}="{escape(value, quote=True)}"')
    if root:
        attributes += ['aria-hidden="true"', 'focusable="false"', '{...props}']
    opening = f"<{tag} {' '.join(attributes)}"
    if len(node):
        return opening + ">" + "".join(render(child) for child in node) + f"</{tag}>"
    return opening + " />"


parts = ['// Generated from the retained Devicon SVGs; see THIRD-PARTY-NOTICES.md.\nimport type { SVGProps } from "react"\n']
for name, component in NAMES.items():
    tree = ET.parse(SOURCE / (name + ".svg"))
    parts.append(f'export function {component}(props: SVGProps<SVGSVGElement>) {{ return ({render(tree.getroot(), True)}) }}')
(ROOT / "src/components/localized/toolkit-brand-icons.tsx").write_text("\n\n".join(parts) + "\n")
print("Generated", len(NAMES), "inline icons")
