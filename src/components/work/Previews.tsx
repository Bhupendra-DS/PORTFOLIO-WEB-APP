const box = { fill: 'hsl(224 40% 9%)', stroke: 'rgb(255 255 255 / .2)' };
const text = { fill: 'hsl(220 40% 94%)', fontSize: 14, fontWeight: 500, textAnchor: 'middle' as const };
const wire = { fill: 'none', stroke: 'hsl(219 100% 75%)', strokeWidth: 1.5, className: 'dash-flow' };

function Node({ x, y, w, label, hot }: { x: number; y: number; w: number; label: string; hot?: boolean }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 19} width={w} height={38} rx={12} {...box} {...(hot && { stroke: 'hsl(219 100% 75%)', fill: 'hsl(223 60% 20%)' })} />
      <text x={x} y={y + 5} {...text}>
        {label}
      </text>
    </g>
  );
}

export function AgentGraph() {
  return (
    <svg
      viewBox="0 0 400 230"
      className="w-full"
      role="img"
      aria-label="Agent graph: a planner feeds extraction and enrichment agents, a validator checks both, and accepted results become ranked matches."
    >
      <path d="M200 45 C200 75 95 60 95 92" {...wire} />
      <path d="M200 45 C200 75 305 60 305 92" {...wire} />
      <path d="M95 128 C95 158 145 158 145 186" {...wire} />
      <path d="M305 128 C305 158 145 142 145 186" {...wire} />
      <path d="M192 205 H238" {...wire} />
      <Node x={200} y={27} w={92} label="Planner" />
      <Node x={95} y={110} w={108} label="Extraction" />
      <Node x={305} y={110} w={112} label="Enrichment" />
      <Node x={145} y={205} w={94} label="Validator" hot />
      <Node x={305} y={205} w={134} label="Ranked matches" />
    </svg>
  );
}

export function RagLoop() {
  return (
    <svg
      viewBox="0 0 400 230"
      className="w-full"
      role="img"
      aria-label="Data flow: uploaded resumes are redacted and embedded in FAISS, then an agent uses retrieval, live job search and session memory to answer."
    >
      <path d="M116 27 H150" {...wire} />
      <path d="M250 27 H284" {...wire} />
      <path d="M335 46 C335 80 200 60 200 94" {...wire} />
      <path d="M100 176 C100 145 172 155 172 132" {...wire} />
      <path d="M300 176 C300 145 228 155 228 132" {...wire} />
      <Node x={66} y={27} w={100} label="Resume" />
      <Node x={200} y={27} w={100} label="Redaction" />
      <Node x={335} y={27} w={102} label="FAISS index" />
      <Node x={200} y={113} w={92} label="Agent" hot />
      <Node x={100} y={195} w={142} label="Live job search" />
      <Node x={300} y={195} w={142} label="Session memory" />
    </svg>
  );
}
