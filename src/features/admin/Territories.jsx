import PageHeader from '../../components/ui/PageHeader.jsx';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import { Plus, MapPin } from 'lucide-react';
import { territories } from '../../mock/db.js';

// US-1a territory tree (state → region → area → beat).
export default function Territories() {
  const children = (parentId) => territories.filter((t) => t.parentId === parentId);
  const Node = ({ node, depth }) => (
    <div>
      <div className="flex items-center gap-2 py-1.5 text-sm" style={{ paddingLeft: depth * 20 }}>
        <MapPin size={14} className="text-primary-600" />
        <span className="font-medium text-ink">{node.name}</span>
        <span className="text-xs text-muted">· {node.level}</span>
        {node.mr && <span className="badge-neutral text-[10px]">→ {node.mr}</span>}
      </div>
      {children(node.id).map((c) => <Node key={c.id} node={c} depth={depth + 1} />)}
    </div>
  );
  return (
    <div>
      <PageHeader title="Territories" subtitle="Region → Area → Beat, assigned to MRs"
        actions={<Button><Plus size={16} /> Add node</Button>} />
      <Card><CardBody>
        {children(null).map((root) => <Node key={root.id} node={root} depth={0} />)}
      </CardBody></Card>
    </div>
  );
}
