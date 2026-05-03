// Modals — Add resident, Mark paid, Resident detail, Room detail, etc.

function AddResidentModal({ store, setStore, onClose, push }) {
  const [form, setForm] = React.useState({ name: '', phone: '', share: 2, room: '', occupation: '', hometown: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Find rooms with vacancy matching share type
  const availableRooms = Object.entries(ROOM_MAP).filter(([n, r]) => {
    const occ = store.residents.filter(x => x.room === n).length;
    return r.capacity > occ && r.share === Number(form.share);
  }).map(([n]) => n);

  const submit = () => {
    if (!form.name || !form.phone) return push('Name and phone are required', 'error');
    const beds = ['A','B','C','D'];
    const taken = store.residents.filter(r => r.room === form.room).map(r => r.bed);
    const bed = beds.find(b => !taken.includes(b)) || 'A';
    const newR = {
      id: 'R' + String(100 + store.residents.length).padStart(3, '0'),
      name: form.name, phone: form.phone, share: Number(form.share),
      room: form.room || availableRooms[0] || '101', bed,
      joined: '2026-04-08', rent: SHARING_TYPES[form.share].rent,
      status: 'advance', paidOn: '2026-04-08', dues: 0,
      advance: SHARING_TYPES[form.share].deposit,
      occupation: form.occupation || '—', college: null, age: 25, hometown: form.hometown || '—',
    };
    setStore(s => ({ ...s, residents: [newR, ...s.residents] }));
    push(`${form.name} added · Room ${newR.room} · Bed ${bed}`, 'success');
    onClose();
  };

  return (
    <Modal title="Add resident" sub="New PG check-in · advance & first month rent" onClose={onClose}
      footer={<><button className="btn" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={submit}>Add resident</button></>}>
      <div className="form-grid">
        <div><div className="label">Full name</div><input className="input" value={form.name} onChange={set('name')} placeholder="Rohit Reddy"/></div>
        <div><div className="label">Phone</div><input className="input" value={form.phone} onChange={set('phone')} placeholder="98480 12340"/></div>
        <div><div className="label">Sharing type</div>
          <select className="select" value={form.share} onChange={set('share')}>
            {[1,2,3,4].map(s => <option key={s} value={s}>{SHARING_TYPES[s].label} — {inr(SHARING_TYPES[s].rent)}/mo</option>)}
          </select>
        </div>
        <div><div className="label">Room</div>
          <select className="select" value={form.room} onChange={set('room')}>
            <option value="">Auto-assign ({availableRooms.length} available)</option>
            {availableRooms.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div><div className="label">Occupation</div><input className="input" value={form.occupation} onChange={set('occupation')} placeholder="Software Engineer · TCS"/></div>
        <div><div className="label">Hometown</div><input className="input" value={form.hometown} onChange={set('hometown')} placeholder="Warangal"/></div>
        <div className="full" style={{ background: 'var(--bg-2)', padding: 12, borderRadius: 6, fontSize: 12, color: 'var(--ink-2)' }}>
          <div style={{ display:'flex', justifyContent:'space-between' }}><span>Monthly rent</span><span className="num" style={{ fontWeight: 500 }}>{inr(SHARING_TYPES[form.share].rent)}</span></div>
          <div style={{ display:'flex', justifyContent:'space-between' }}><span>Security deposit (refundable)</span><span className="num" style={{ fontWeight: 500 }}>{inr(SHARING_TYPES[form.share].deposit)}</span></div>
          <div style={{ height:1, background:'var(--border)', margin: '8px 0' }}/>
          <div style={{ display:'flex', justifyContent:'space-between', fontWeight: 600, color: 'var(--ink)' }}><span>Total payable today</span><span className="num">{inr(SHARING_TYPES[form.share].rent + SHARING_TYPES[form.share].deposit)}</span></div>
        </div>
      </div>
    </Modal>
  );
}

function MarkPaidModal({ store, setStore, residentId, onClose, push }) {
  const r = store.residents.find(x => x.id === residentId);
  const [amount, setAmount] = React.useState(r.dues);
  const [method, setMethod] = React.useState('UPI');
  const [ref, setRef] = React.useState('');
  if (!r) return null;

  const submit = () => {
    const a = Number(amount);
    if (!a || a <= 0) return push('Enter a valid amount', 'error');
    const newDues = Math.max(0, r.dues - a);
    const newStatus = newDues === 0 ? 'paid' : 'partial';
    setStore(s => ({
      ...s,
      residents: s.residents.map(x => x.id === r.id ? { ...x, dues: newDues, status: newStatus, paidOn: '2026-04-08' } : x),
      payments: [{
        id: 'P0' + (422 + s.payments.length), date: '2026-04-08', residentId: r.id, name: r.name,
        amount: a, method, ref: ref || (method === 'UPI' ? 'UPI/426' + Math.floor(Math.random()*900000+100000) : 'Receipt #' + (422 + s.payments.length)),
        forMonth: 'April 2026',
      }, ...s.payments],
    }));
    push(`${inr(a)} recorded for ${r.name}`, 'success');
    onClose();
  };

  return (
    <Modal title="Record payment" sub={`${r.name} · Room ${r.room}`} onClose={onClose}
      footer={<><button className="btn" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={submit}>Record payment</button></>}>
      <div className="form-grid">
        <div className="full" style={{ background: 'var(--bg-2)', padding: 12, borderRadius: 6, fontSize: 13 }}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom: 4 }}><span style={{ color: 'var(--ink-3)' }}>April rent</span><span className="num">{inr(r.rent)}</span></div>
          <div style={{ display:'flex', justifyContent:'space-between' }}><span style={{ color: 'var(--ink-3)' }}>Outstanding</span><span className="num" style={{ color: 'var(--bad)', fontWeight: 500 }}>{inr(r.dues)}</span></div>
        </div>
        <div><div className="label">Amount received</div><input className="input" type="number" value={amount} onChange={(e) => setAmount(e.target.value)}/></div>
        <div><div className="label">Method</div>
          <select className="select" value={method} onChange={(e) => setMethod(e.target.value)}>
            <option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option>
          </select>
        </div>
        <div className="full"><div className="label">Reference (optional)</div><input className="input" placeholder={method === 'UPI' ? 'UPI Transaction ID' : method === 'Bank Transfer' ? 'NEFT/IMPS reference' : 'Receipt note'} value={ref} onChange={(e) => setRef(e.target.value)}/></div>
        <div className="full" style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: 'var(--ink-3)' }}>
          <input type="checkbox" defaultChecked/> Send receipt via WhatsApp to {r.phone}
        </div>
      </div>
    </Modal>
  );
}

function ResidentDetailModal({ store, residentId, onClose, push, openModal }) {
  const r = store.residents.find(x => x.id === residentId);
  if (!r) return null;
  const t = SHARING_TYPES[r.share];
  const myPayments = store.payments.filter(p => p.residentId === r.id);

  return (
    <Modal title={r.name} sub={`${t.label} · Room ${r.room} · Bed ${r.bed}`} onClose={onClose} width={620}
      footer={<>
        <button className="btn btn-danger" onClick={() => { push(`Vacate flow initiated for ${r.name}`, 'info'); onClose(); }}>Initiate vacate</button>
        <div className="spacer"/>
        <button className="btn" onClick={onClose}>Close</button>
        {r.dues > 0 && <button className="btn btn-primary" onClick={() => { onClose(); setTimeout(() => openModal({ kind: 'mark-paid', id: r.id }), 50); }}>Record payment</button>}
      </>}>
      <div style={{ display:'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 18 }}>
        <Field label="Phone" v={r.phone}/>
        <Field label="Joined" v={r.joined}/>
        <Field label="Hometown" v={r.hometown}/>
        <Field label="Occupation" v={r.occupation}/>
        <Field label="Monthly rent" v={inr(r.rent)}/>
        <Field label="Deposit held" v={inr(r.advance)}/>
      </div>

      <div className="section-title" style={{ fontSize: 11 }}>April 2026 status</div>
      <div className="card card-pad" style={{ marginBottom: 16 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize: 12, color:'var(--ink-3)' }}>Current rent cycle</div>
            <div style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }} className="num">{inr(r.rent - r.dues)} <span style={{ color:'var(--ink-3)', fontWeight: 400, fontSize: 14 }}>/ {inr(r.rent)}</span></div>
          </div>
          <StatusBadge status={r.status}/>
        </div>
        <div className="bar" style={{ marginTop: 12 }}><i style={{ width: ((r.rent-r.dues)/r.rent*100)+'%', background: r.dues > 0 ? '#eab308' : '#22c55e' }}/></div>
      </div>

      <div className="section-title" style={{ fontSize: 11 }}>Payment history</div>
      <div style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Date</th><th>Receipt</th><th>Method</th><th className="right">Amount</th></tr></thead>
          <tbody>
            {myPayments.length > 0 ? myPayments.map(p => (
              <tr key={p.id}><td className="muted num">{p.date}</td><td className="num">{p.id}</td><td className="muted">{p.method}</td><td className="right num" style={{ fontWeight: 500 }}>{inr(p.amount)}</td></tr>
            )) : <tr><td colSpan="4" style={{ color: 'var(--ink-3)', textAlign: 'center', padding: '24px' }}>No payments yet</td></tr>}
          </tbody>
        </table>
      </div>
    </Modal>
  );
}

function Field({ label, v }) {
  return <div><div style={{ fontSize: 11, color: 'var(--ink-3)', textTransform:'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>{label}</div><div style={{ fontSize: 14, color: 'var(--ink)' }}>{v}</div></div>;
}

function RoomDetailModal({ store, setStore, number, onClose, push }) {
  const room = ROOM_MAP[number];
  const t = SHARING_TYPES[room.share];
  const occupants = store.residents.filter(r => r.room === number);
  const beds = ['A', 'B', 'C', 'D'].slice(0, room.capacity);

  return (
    <Modal title={`Room ${number}`} sub={`Floor ${room.floor} · ${t.label} · ${inr(t.rent)}/month per bed`} onClose={onClose} width={520}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 18 }}>
        {beds.map(b => {
          const r = occupants.find(x => x.bed === b);
          return (
            <div key={b} style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 12, background: r ? '#fff' : 'var(--bg-2)' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Bed {b}</span>
                {!r && <span className="badge" style={{ background:'#dcfce7', color:'#15803d' }}><span className="dot" style={{ background:'#22c55e' }}/>Vacant</span>}
              </div>
              {r ? (
                <div>
                  <div style={{ display: 'flex', alignItems:'center', gap: 8, marginBottom: 6 }}>
                    <Avatar name={r.name} size={28}/>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{r.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>Since {r.joined}</div>
                    </div>
                  </div>
                  <div style={{ display:'flex', gap: 6, marginTop: 8 }}>
                    <button className="btn btn-sm" style={{ flex: 1, justifyContent: 'center' }} onClick={() => push(`Bed reassign for ${r.name} opened`, 'info')}>Reassign</button>
                  </div>
                </div>
              ) : (
                <button className="btn btn-sm btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }} onClick={() => push(`Allot bed ${number}-${b}`, 'info')}>Allot bed</button>
              )}
            </div>
          );
        })}
      </div>

      <div className="section-title" style={{ fontSize: 11 }}>Room summary</div>
      <div className="card card-pad" style={{ background: 'var(--bg-2)' }}>
        <div style={{ display:'flex', justifyContent:'space-between', fontSize: 13, marginBottom: 6 }}><span style={{ color: 'var(--ink-3)' }}>Occupancy</span><span className="num">{occupants.length} / {room.capacity}</span></div>
        <div style={{ display:'flex', justifyContent:'space-between', fontSize: 13, marginBottom: 6 }}><span style={{ color: 'var(--ink-3)' }}>Monthly revenue</span><span className="num">{inr(occupants.length * t.rent)} <span style={{ color: 'var(--ink-3)' }}>/ {inr(room.capacity * t.rent)} max</span></span></div>
        <div style={{ display:'flex', justifyContent:'space-between', fontSize: 13 }}><span style={{ color: 'var(--ink-3)' }}>Deposits held</span><span className="num">{inr(occupants.reduce((a, r) => a + r.advance, 0))}</span></div>
      </div>
    </Modal>
  );
}

function GenericInfoModal({ title, sub, onClose, children }) {
  return <Modal title={title} sub={sub} onClose={onClose} footer={<button className="btn" onClick={onClose}>Got it</button>}>{children}</Modal>;
}

Object.assign(window, { AddResidentModal, MarkPaidModal, ResidentDetailModal, RoomDetailModal, GenericInfoModal });
