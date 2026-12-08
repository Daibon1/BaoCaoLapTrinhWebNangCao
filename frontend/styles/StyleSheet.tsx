type Declarations = Record<string, string>;
type Rules = [selector: string, block: Declarations | Rules][];

export function defineStyles(rules: Rules): string {
  return rules.map(([selector, block]) => {
    const contents = Array.isArray(block)
      ? defineStyles(block)
      : Object.entries(block).map(([name, value]) => {
          const property = name.startsWith("--")
            ? name
            : name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
          return `${property}:${value};`;
        }).join("");
    return `${selector}{${contents}}`;
  }).join("\n");
}

export default function StyleSheet({ styles }: { styles: string }) {
  return <style>{styles}</style>;
}
