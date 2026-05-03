// More admin tab views — Rent, Reminders, Reservations, Vacating, Feedback, Reconciliation

// ─────────────────────────────── RENT COLLECTION ───────────────────────────────
function RentView({ store, setStore, push, openModal }) {
  const [tab, setTab] = React.useState('current');
  const [search, setSearch] = React.useState('');

  const filtered = store.residents.filter(r => {
    if (tab === 'pending' && !(r.status === 'due' || r.status === 'overdue' || r.status === 'partial')) return false;
    if (tab === 'paid' && !(r.status === 'paid' || r.status === 'advance')) return false;
    if (search && !r.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const collected = store.payments.reduce((a,p) => a + p.amount, 0);
  const expected = store.residents.reduce((a,r) => a + r.rent, 0);
  const pending = expected - collected;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="h-page-title">Rent collection</h1>
          <p className="h-page-sub">April 2026 · Cycle closes April 15</p>
        </div>
        <div style={{ display:'flex', gap: 8 }}>
          <button className="btn"><span style={{display:'flex'}}>{Icons.dl}</span>Statement</button>
          <button className="btn btn-primary" onClick={() => openModal('record-payment')}><span style={{display:'flex'}}>{Icons.plus}</span>Record payment</button>
        </div>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 22 }}>
        <div className="kpi"><div className="kpi-label">Expected</div><div className="kpi-value">{inrShort(expected)}</div><div className="kpi-sub" style={{ marginTop: 14 }}>Across {store.residents.length} residents</div></div>
        <div className="kpi"><div className="kpi-label">Collected</div><div className="kpi-value" style={{ color:'var(--good)' }}>{inrShort(collected)}</div><div className="kpi-sub" style={{ marginTop: 14 }}>{Math.round(collected/expected*100)}% of expected</div></div>
        <div className="kpi"><div className="kpi-label">Pending</div><div className="kpi-value" style={{ color: 'var(--bad)' }}>{inrShort(pending)}</div><div className="kpi-sub" style={{ marginTop: 14 }}>{store.residents.filter(r => r.dues > 0).length} residents have dues</div></div>
        <div className="kpi"><div className="kpi-label">Advance held</div><div className="kpi-value">{inrShort(store.residents.reduce((a,r) => a + r.advance, 0))}</div><div className="kpi-sub" style={{ marginTop: 14 }}>Refundable security deposit</div></div>
      </div>

      <div className="tabs">
        {[['current','All residents'], ['pending','Pending dues'], ['paid','Paid']].map(([k, l]) => (
          <button key={k} className={`tab ${tab===k?'active':''}`} onClick={() => setTab(k)}>{l} <span style={{ marginLeft: 4, color:'var(--ink-4)', fontWeight: 400 }}>{
            k==='current' ? store.residents.length : k==='pending' ? store.residents.filter(r => r.dues > 0).length : store.residents.filter(r => r.dues === 0).length
          }</span></button>
        ))}
      </div>

      <div className="toolbar">
        <div className="search-wrap" style={{ flex: 'none', width: 280 }}>
          <span className="ic">{Icons.search}</span>
          <input className="input" placeholder="Search resident…" value={search} onChange={(e)=>setSearch(e.target.value)}/>
        </div>
        <div className="spacer"/>
        {tab === 'pending' && <button className="btn btn-sm btn-primary" onClick={() => openModal('bulk-remind')}><span style={{display:'flex'}}>{Icons.send}</span>Send reminders to all</button>}
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th>Resident</th><th>Room</th><th>For month</th><th className="right">Rent</th><th className="right">Paid</th><th className="right">Due</th><th>Status</th><th>Last paid</th><th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => {
              const paid = r.rent - r.dues;
              return (
                <tr key={r.id}>
                  <td><div className="row-name"><Avatar name={r.name}/><div><div style={{ fontWeight: 500 }}>{r.name}</div><div className="meta">{r.phone}</div></div></div></td>
                  <td className="num">{r.room} · {r.bed}</td>
                  <td className="muted">April 2026</td>
                  <td className="right num">{inr(r.rent)}</td>
                  <td className="right num" style={{ color: paid > 0 ? 'var(--good)' : 'var(--ink-4)' }}>{paid > 0 ? inr(paid) : '—'}</td>
                  <td className="right num" style={{ color: r.dues > 0 ? 'var(--bad)' : 'var(--ink-4)', fontWeight: r.dues > 0 ? 500 : 400 }}>{r.dues > 0 ? inr(r.dues) : '—'}</td>
                  <td><StatusBadge status={r.status}/></td>
                  <td className="muted num">{r.paidOn || '—'}</td>
                  <td>
                    <div style={{ display:'flex', gap: 4 }}>
                      {r.dues > 0 && <button className="btn btn-sm btn-primary" onClick={() => openModal({ kind: 'mark-paid', id: r.id })}>Mark paid</button>}
                      {r.dues > 0 && <button className="btn btn-sm" title="Send reminder" onClick={() => { push(`Reminder sent to ${r.name} via WhatsApp`, 'success'); }}>{Icons.send}</button>}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="empty">No residents in this view.</div>}
      </div>
    </div>
  );
}

// ─────────────────────────────── REMINDERS ───────────────────────────────
function RemindersView({ store, push, openModal }) {
  const [selected, setSelected] = React.useState(new Set(PENDING_REMINDERS.map(r => r.residentId)));
  const [channels, setChannels] = React.useState(new Set(['WhatsApp']));
  const toggle = (id) => { const n = new Set(selected); n.has(id) ? n.delete(id) : n.add(id); setSelected(n); };
  const toggleCh = (c) => { const n = new Set(channels); n.has(c) ? n.delete(c) : n.add(c); setChannels(n); };

  const pending = PENDING_REMINDERS.filter(r => store.residents.find(x => x.id === r.residentId)?.dues > 0);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="h-page-title">Reminders</h1>
          <p className="h-page-sub">Send rent reminders across WhatsApp, SMS, and Email in one click</p>
        </div>
        <div style={{ display:'flex', gap: 8 }}>
          <button className="btn"><span style={{display:'flex'}}>{Icons.cog}</span>Templates</button>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: '1fr 380px', gap: 16 }}>
        <div>
          <div className="toolbar">
            <span style={{ fontSize: 13, color:'var(--ink-2)' }}>{selected.size} of {pending.length} selected</span>
            <div className="spacer"/>
            <button className="btn btn-sm" onClick={() => setSelected(new Set(pending.map(p => p.residentId)))}>Select all</button>
            <button className="btn btn-sm" onClick={() => setSelected(new Set())}>Clear</button>
          </div>
          <div className="card" style={{ overflow: 'hidden' }}>
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{ width: 36 }}></th><th>Resident</th><th>Room</th><th className="right">Dues</th><th>Days late</th><th>Suggested</th>
                </tr>
              </thead>
              <tbody>
                {pending.map(r => (
                  <tr key={r.residentId} onClick={() => toggle(r.residentId)} style={{ cursor: 'pointer' }}>
                    <td><input type="checkbox" checked={selected.has(r.residentId)} onChange={()=>toggle(r.residentId)} onClick={(e) => e.stopPropagation()}/></td>
                    <td><div className="row-name"><Avatar name={r.name}/><div style={{ fontWeight: 500 }}>{r.name}</div></div></td>
                    <td className="num">{r.room}</td>
                    <td className="right num" style={{ color: 'var(--bad)', fontWeight: 500 }}>{inr(r.dues)}</td>
                    <td><span className="badge" style={{ background: r.daysLate > 15 ? '#fee2e2' : '#fef9c3', color: r.daysLate > 15 ? '#b91c1c' : '#a16207' }}><span className="dot" style={{ background: r.daysLate > 15 ? '#ef4444' : '#eab308' }}/>{r.daysLate} days</span></td>
                    <td>
                      <div style={{ display:'flex', gap: 4 }}>
                        {r.channels.map(c => <span key={c} className="tag-pill">{c}</span>)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Compose pane */}
        <div>
          <div className="card card-pad" style={{ position: 'sticky', top: 16 }}>
            <div style={{ font:'600 14px/1.2 var(--font)', marginBottom: 4 }}>Compose</div>
            <div style={{ fontSize: 12, color:'var(--ink-3)', marginBottom: 14 }}>Select channels and personalize the message</div>

            <div className="label">Channels</div>
            <div style={{ display:'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
              {[
                ['WhatsApp', Icons.whatsapp, '#22c55e'],
                ['SMS', Icons.msg, '#2563eb'],
                ['Email', Icons.mail, '#7c3aed'],
                ['In-app', Icons.bell, '#0891b2'],
              ].map(([c, ic, col]) => {
                const on = channels.has(c);
                return (
                  <button key={c} className="btn btn-sm" onClick={() => toggleCh(c)} style={{ background: on ? col : 'var(--surface)', color: on ? '#fff' : 'var(--ink-2)', borderColor: on ? col : 'var(--border-2)' }}>
                    <span style={{display:'flex'}}>{ic}</span>{c}
                  </button>
                );
              })}
            </div>

            <div className="label">Template</div>
            <select className="select" defaultValue="rent_due" style={{ marginBottom: 14 }}>
              <option value="rent_due">Rent due — friendly</option>
              <option value="rent_overdue">Rent overdue — firm</option>
              <option value="rent_final">Final notice</option>
              <option value="custom">Custom message</option>
            </select>

            <div className="label">Message</div>
            <textarea className="textarea" rows={6} defaultValue={`Hi {{name}}, this is a friendly reminder that your April rent of ₹{{dues}} is pending.\n\nKindly pay at your earliest. If you've already paid, please ignore this message.\n\n— Sai Krishna Residency`}/>

            <div style={{ background:'var(--bg-2)', padding: 12, borderRadius: 6, marginTop: 14, fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              <span style={{ fontWeight: 500 }}>Preview for Arjun Pillai:</span><br/>
              "Hi <span style={{ background: '#fef08a', padding: '0 3px' }}>Arjun Pillai</span>, this is a friendly reminder that your April rent of <span style={{ background: '#fef08a', padding: '0 3px' }}>₹9,000</span> is pending…"
            </div>

            <button className="btn btn-primary" style={{ width: '100%', height: 38, marginTop: 16, justifyContent: 'center' }} onClick={() => {
              push(`Reminders sent to ${selected.size} residents via ${[...channels].join(', ')}`, 'success');
            }}>
              <span style={{display:'flex'}}>{Icons.send}</span>Send to {selected.size} {selected.size === 1 ? 'resident' : 'residents'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────── RESERVATIONS ───────────────────────────────
function ReservationsView({ store, push, openModal }) {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="h-page-title">Reservations</h1>
          <p className="h-page-sub">Upcoming move-ins and inquiries</p>
        </div>
        <div style={{ display:'flex', gap: 8 }}>
          <button className="btn btn-primary" onClick={() => openModal('add-reservation')}><span style={{display:'flex'}}>{Icons.plus}</span>New reservation</button>
        </div>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 22, gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpi"><div className="kpi-label">Confirmed</div><div className="kpi-value">{RESERVATIONS.filter(r => r.status === 'confirmed').length}</div><div className="kpi-sub" style={{marginTop:14}}>Advance received</div></div>
        <div className="kpi"><div className="kpi-label">Pending advance</div><div className="kpi-value" style={{color:'var(--warn)'}}>{RESERVATIONS.filter(r => r.status === 'pending_advance').length}</div><div className="kpi-sub" style={{marginTop:14}}>Awaiting payment</div></div>
        <div className="kpi"><div className="kpi-label">Site visits</div><div className="kpi-value">{RESERVATIONS.filter(r => r.status === 'site_visit').length}</div><div className="kpi-sub" style={{marginTop:14}}>Toured, deciding</div></div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Guest</th><th>Sharing</th><th>Room req.</th><th>Move-in</th><th>Source</th><th className="right">Advance</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {RESERVATIONS.map(r => (
              <tr key={r.id}>
                <td>
                  <div className="row-name"><Avatar name={r.name}/><div><div style={{ fontWeight: 500 }}>{r.name}</div><div className="meta">{r.phone}</div></div></div>
                </td>
                <td><span className="tag-pill" style={{ borderColor: SHARING_TYPES[r.share].color+'40', color: SHARING_TYPES[r.share].color, background:'transparent' }}>{r.share === 1 ? 'Private' : `${r.share}-share`}</span></td>
                <td className="num">{r.requestedRoom || <span className="muted">Auto-assign</span>}</td>
                <td className="num">{r.joinDate}</td>
                <td className="muted">{r.source}</td>
                <td className="right num">{r.advance > 0 ? inr(r.advance) : <span style={{ color: 'var(--warn)' }}>Pending</span>}</td>
                <td>
                  {r.status === 'confirmed' && <span className="badge" style={{ background:'#dcfce7', color:'#15803d' }}><span className="dot" style={{ background:'#22c55e'}}/>Confirmed</span>}
                  {r.status === 'pending_advance' && <span className="badge" style={{ background:'#fef9c3', color:'#a16207' }}><span className="dot" style={{ background:'#eab308'}}/>Pending advance</span>}
                  {r.status === 'site_visit' && <span className="badge" style={{ background:'#dbeafe', color:'#1d4ed8' }}><span className="dot" style={{ background:'#3b82f6'}}/>Site visit</span>}
                </td>
                <td>
                  <div style={{ display:'flex', gap: 4 }}>
                    {r.status === 'confirmed' && <button className="btn btn-sm btn-primary" onClick={() => { push(`${r.name} converted to resident, allotted to room ${r.requestedRoom || '402'}`, 'success'); }}>Check-in</button>}
                    {r.status === 'pending_advance' && <button className="btn btn-sm" onClick={() => push(`Reminder sent to ${r.name}`, 'success')}>Remind</button>}
                    {r.status === 'site_visit' && <button className="btn btn-sm">Follow-up</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─────────────────────────────── VACATING ───────────────────────────────
function VacatingView({ store, push, openModal }) {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="h-page-title">Vacating</h1>
          <p className="h-page-sub">Notices, refunds and check-out flow</p>
        </div>
        <div style={{ display:'flex', gap: 8 }}>
          <button className="btn btn-primary" onClick={() => openModal('initiate-vacate')}><span style={{display:'flex'}}>{Icons.exit}</span>Initiate vacate</button>
        </div>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 22, gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpi"><div className="kpi-label">Vacating today</div><div className="kpi-value">{VACATING.filter(v => v.status === 'vacating_today').length}</div></div>
        <div className="kpi"><div className="kpi-label">Notice given</div><div className="kpi-value">{VACATING.filter(v => v.status === 'notice_given').length}</div></div>
        <div className="kpi"><div className="kpi-label">Refunds pending</div><div className="kpi-value">{inrShort(VACATING.reduce((a, v) => a + v.refundDue, 0))}</div></div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Resident</th><th>Room</th><th>Notice given</th><th>Vacate date</th><th>Reason</th><th className="right">Deposit</th><th className="right">Deductions</th><th className="right">Refund</th><th></th></tr></thead>
          <tbody>
            {VACATING.map(v => {
              const r = store.residents.find(x => x.id === v.residentId) || {};
              return (
                <tr key={v.id}>
                  <td><div className="row-name"><Avatar name={v.name}/><div style={{ fontWeight: 500 }}>{v.name}</div></div></td>
                  <td className="num">{v.room}</td>
                  <td className="muted num">{v.noticeDate}</td>
                  <td className="num" style={{ fontWeight: 500 }}>{v.vacateDate}</td>
                  <td className="muted" style={{ maxWidth: 180 }}>{v.reason}</td>
                  <td className="right num">{inr(r.advance || 0)}</td>
                  <td className="right num" style={{ color: v.deductions > 0 ? 'var(--bad)' : 'var(--ink-3)' }}>{v.deductions > 0 ? inr(v.deductions) : '—'}</td>
                  <td className="right num" style={{ fontWeight: 500, color: v.refundDue > 0 ? 'var(--good)' : 'var(--ink-3)' }}>{inr(v.refundDue)}</td>
                  <td>
                    {v.status === 'vacating_today' && <button className="btn btn-sm btn-primary" onClick={() => push(`${v.name} checked out · ₹${v.refundDue.toLocaleString('en-IN')} refunded`, 'success')}>Check-out</button>}
                    {v.status === 'notice_given' && <button className="btn btn-sm">Process</button>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─────────────────────────────── FEEDBACK ───────────────────────────────
function FeedbackView({ store, setStore, push }) {
  const [selected, setSelected] = React.useState(store.feedback[0]?.id);
  const [reply, setReply] = React.useState('');
  const sel = store.feedback.find(f => f.id === selected);
  const [filter, setFilter] = React.useState('all');
  const list = store.feedback.filter(f => filter === 'all' || f.status === filter);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="h-page-title">Feedback & complaints</h1>
          <p className="h-page-sub">{store.feedback.filter(f => f.status !== 'resolved').length} open · {store.feedback.filter(f => f.priority === 'high' && f.status !== 'resolved').length} high priority</p>
        </div>
      </div>

      <div className="toolbar">
        {[['all','All'],['open','Open'],['in_progress','In progress'],['resolved','Resolved']].map(([k,l]) => (
          <button key={k} className={`btn btn-sm ${filter===k?'btn-primary':''}`} onClick={()=>setFilter(k)}>{l}</button>
        ))}
      </div>

      <div className="card" style={{ display:'grid', gridTemplateColumns: '380px 1fr', minHeight: 540, overflow:'hidden' }}>
        <div style={{ borderRight: '1px solid var(--border)', overflow: 'auto' }}>
          {list.map(f => (
            <div key={f.id} onClick={() => setSelected(f.id)} style={{
              padding: '14px 16px', borderBottom: '1px solid var(--border)', cursor: 'pointer',
              background: selected === f.id ? 'var(--bg-2)' : 'transparent',
              borderLeft: selected === f.id ? '3px solid var(--ink)' : '3px solid transparent',
            }}>
              <div style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 6 }}>
                <Avatar name={f.name} size={24}/>
                <span style={{ fontSize: 13, fontWeight: 500, flex: 1 }}>{f.name}</span>
                <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>{f.date.slice(5)}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink)', marginBottom: 4, fontWeight: 500 }}>{f.subject}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 8, overflow:'hidden', textOverflow: 'ellipsis', whiteSpace:'nowrap' }}>{f.message}</div>
              <div style={{ display:'flex', gap: 6 }}>
                <span className="tag-pill">{f.category}</span>
                {f.priority === 'high' && <span className="badge" style={{ background:'#fee2e2', color:'#b91c1c' }}><span className="dot" style={{ background:'#ef4444' }}/>High</span>}
                {f.status === 'resolved' && <span className="badge" style={{ background:'#dcfce7', color:'#15803d' }}><span className="dot" style={{ background:'#22c55e' }}/>Resolved</span>}
                {f.status === 'in_progress' && <span className="badge" style={{ background:'#dbeafe', color:'#1d4ed8' }}><span className="dot" style={{ background:'#3b82f6' }}/>In progress</span>}
                {f.status === 'open' && <span className="badge" style={{ background:'#fef9c3', color:'#a16207' }}><span className="dot" style={{ background:'#eab308' }}/>Open</span>}
              </div>
            </div>
          ))}
        </div>

        {sel ? (
          <div style={{ display:'flex', flexDirection:'column' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom: 8 }}>
                <div>
                  <div style={{ font:'600 16px/1.3 var(--font)', letterSpacing: '-0.2px' }}>{sel.subject}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>From {sel.name} · Room {sel.room} · {sel.date}</div>
                </div>
                <div style={{ display:'flex', gap: 6 }}>
                  <select className="select" style={{ width: 'auto' }} defaultValue={sel.status}>
                    <option value="open">Open</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>
            </div>
            <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
              <div style={{ display:'flex', gap: 12, marginBottom: 18 }}>
                <Avatar name={sel.name}/>
                <div style={{ background:'var(--bg-2)', padding: '10px 14px', borderRadius: 8, fontSize: 13, lineHeight: 1.5, maxWidth: 480 }}>
                  {sel.message}
                  <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 6 }}>{sel.date}</div>
                </div>
              </div>
              {sel.replies > 0 && (
                <div style={{ display:'flex', gap: 12, marginBottom: 18, flexDirection: 'row-reverse' }}>
                  <Avatar name="Sai Krishna" size={28}/>
                  <div style={{ background:'#1c1917', color:'#fff', padding: '10px 14px', borderRadius: 8, fontSize: 13, lineHeight: 1.5, maxWidth: 480 }}>
                    Thanks for raising this. I've contacted the plumber, will be fixed by tomorrow.
                    <div style={{ fontSize: 11, opacity: 0.7, marginTop: 6 }}>Owner · 2 hours later</div>
                  </div>
                </div>
              )}
            </div>
            <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border)', background: 'var(--bg-2)' }}>
              <textarea className="textarea" placeholder="Type your reply…" rows={2} value={reply} onChange={(e) => setReply(e.target.value)} style={{ background: '#fff' }}/>
              <div style={{ display:'flex', gap: 8, marginTop: 10, justifyContent:'flex-end' }}>
                <button className="btn btn-sm">Mark resolved</button>
                <button className="btn btn-sm btn-primary" onClick={() => {
                  if (!reply) return push('Please type a reply', 'error');
                  push(`Reply sent to ${sel.name}`, 'success'); setReply('');
                }}><span style={{display:'flex'}}>{Icons.send}</span>Send reply</button>
              </div>
            </div>
          </div>
        ) : <div className="empty">Select a feedback to view</div>}
      </div>
    </div>
  );
}

// ─────────────────────────────── RECONCILIATION ───────────────────────────────
function ReconciliationView({ store, push }) {
  const cash = store.payments.filter(p => p.method === 'Cash').reduce((a,p) => a + p.amount, 0);
  const upi = store.payments.filter(p => p.method === 'UPI').reduce((a,p) => a + p.amount, 0);
  const bank = store.payments.filter(p => p.method === 'Bank Transfer').reduce((a,p) => a + p.amount, 0);
  const total = cash + upi + bank;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="h-page-title">Reconciliation</h1>
          <p className="h-page-sub">April 2026 · Match payments to bank deposits</p>
        </div>
        <div style={{ display:'flex', gap: 8 }}>
          <select className="select" style={{ width: 'auto' }} defaultValue="apr"><option value="apr">April 2026</option><option value="mar">March 2026</option></select>
          <button className="btn"><span style={{display:'flex'}}>{Icons.dl}</span>Export PDF</button>
        </div>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 22 }}>
        <div className="kpi"><div className="kpi-label">Total recorded</div><div className="kpi-value">{inrShort(total)}</div><div className="kpi-sub" style={{ marginTop: 14 }}>{store.payments.length} transactions</div></div>
        <div className="kpi"><div className="kpi-label">UPI</div><div className="kpi-value">{inrShort(upi)}</div><div className="bar" style={{ marginTop: 12 }}><i style={{ width: (upi/total*100)+'%', background: '#7c3aed' }}/></div><div className="kpi-sub">{Math.round(upi/total*100)}% of total</div></div>
        <div className="kpi"><div className="kpi-label">Bank Transfer</div><div className="kpi-value">{inrShort(bank)}</div><div className="bar" style={{ marginTop: 12 }}><i style={{ width: (bank/total*100)+'%', background: '#2563eb' }}/></div><div className="kpi-sub">{Math.round(bank/total*100)}% of total</div></div>
        <div className="kpi"><div className="kpi-label">Cash</div><div className="kpi-value">{inrShort(cash)}</div><div className="bar" style={{ marginTop: 12 }}><i style={{ width: (cash/total*100)+'%', background: '#d97706' }}/></div><div className="kpi-sub">{Math.round(cash/total*100)}% of total</div></div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ font:'600 14px/1.2 var(--font)' }}>Payment ledger</div>
            <span className="tag-pill">{store.payments.length} entries</span>
          </div>
          <div style={{ maxHeight: 540, overflow: 'auto' }}>
            <table className="tbl">
              <thead><tr><th>Date</th><th>Receipt</th><th>Resident</th><th>Method</th><th>Reference</th><th className="right">Amount</th><th></th></tr></thead>
              <tbody>
                {store.payments.map(p => (
                  <tr key={p.id}>
                    <td className="muted num">{p.date.slice(5)}</td>
                    <td className="num" style={{ fontWeight: 500 }}>{p.id}</td>
                    <td>{p.name}</td>
                    <td><span className="tag-pill" style={{ background: p.method === 'UPI' ? '#f3e8ff' : p.method === 'Cash' ? '#fef3c7' : '#dbeafe', color: p.method === 'UPI' ? '#7c3aed' : p.method === 'Cash' ? '#a16207' : '#1d4ed8', borderColor: 'transparent' }}>{p.method}</span></td>
                    <td className="muted" style={{ fontSize: 12, fontFamily: 'ui-monospace, monospace' }}>{p.ref}</td>
                    <td className="right num" style={{ fontWeight: 500 }}>{inr(p.amount)}</td>
                    <td><span style={{ color: 'var(--good)' }} title="Reconciled">{Icons.check}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="card card-pad" style={{ marginBottom: 12 }}>
            <div style={{ font:'600 14px/1.2 var(--font)', marginBottom: 12 }}>Reconciliation summary</div>
            <Row label="Expected (residents × rent)" v={inr(478000)}/>
            <Row label="Collected to date" v={inr(total)}/>
            <Row label="Pending dues" v={inr(478000-total)} c="var(--bad)"/>
            <div style={{ height:1, background:'var(--border)', margin: '10px 0' }}/>
            <Row label="Bank balance" v={inr(total)} bold/>
            <Row label="Cash on hand" v={inr(cash)}/>
            <div style={{ height:1, background:'var(--border)', margin: '10px 0' }}/>
            <Row label="Variance" v={inr(0)} c="var(--good)" bold/>
            <div style={{ background:'#dcfce7', color: '#15803d', padding: 10, borderRadius: 6, fontSize: 12, marginTop: 14, display:'flex', gap: 8 }}>
              <span style={{display:'flex'}}>{Icons.check}</span>
              <span>All entries reconciled. No discrepancies.</span>
            </div>
          </div>

          <div className="card card-pad">
            <div style={{ font:'600 14px/1.2 var(--font)', marginBottom: 12 }}>Sharing-wise breakdown</div>
            {[1,2,3,4].map(s => {
              const t = SHARING_TYPES[s];
              const amt = store.payments.filter(p => store.residents.find(r => r.id === p.residentId)?.share === s).reduce((a,p) => a + p.amount, 0);
              return <Row key={s} label={t.label} v={inr(amt)}/>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
function Row({ label, v, c, bold }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', padding: '6px 0', fontSize: 13 }}>
      <span style={{ color: 'var(--ink-2)' }}>{label}</span>
      <span className="num" style={{ color: c || 'var(--ink)', fontWeight: bold ? 600 : 500 }}>{v}</span>
    </div>
  );
}

Object.assign(window, { RentView, RemindersView, ReservationsView, VacatingView, FeedbackView, ReconciliationView });
