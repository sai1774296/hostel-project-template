// Admin tab views — Dashboard, Residents, Rooms, Rent, Reminders, Reservations, Vacating, Feedback, Reconciliation

// ─────────────────────────────── DASHBOARD ───────────────────────────────
function DashboardView({ store, push }) {
  const occ = store.residents.length;
  const cap = PROPERTY.totalBeds;
  const occPct = Math.round(occ / cap * 100);

  const dueResidents = store.residents.filter(r => r.status === 'due' || r.status === 'overdue' || r.status === 'partial');
  const totalDue = dueResidents.reduce((a, r) => a + r.dues, 0);
  const collected = store.payments.reduce((a, p) => a + p.amount, 0);
  const expected = collected + totalDue;
  const collPct = Math.round(collected / expected * 100);

  const today = store.payments.filter(p => p.date === '2026-04-08').reduce((a,p) => a + p.amount, 0);
  const openFeedback = store.feedback.filter(f => f.status !== 'resolved').length;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="h-page-title">Good morning, Sai</h1>
          <p className="h-page-sub">{PROPERTY.name} · {PROPERTY.area} · April 8, 2026</p>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><span style={{display:'flex'}}>{Icons.dl}</span>Export</button>
          <button className="btn btn-primary" onClick={() => push('Quick action menu opened', 'info')}><span style={{display:'flex'}}>{Icons.plus}</span>Quick add</button>
        </div>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 24 }}>
        <div className="kpi">
          <div className="kpi-label">Occupancy</div>
          <div className="kpi-value">{occ}<span style={{ fontSize: 16, color: 'var(--ink-3)', fontWeight: 500 }}> / {cap}</span></div>
          <div className="bar" style={{ marginTop: 12 }}><i style={{ width: occPct+'%', background: '#15803d' }}/></div>
          <div className="kpi-sub">{occPct}% full · {cap - occ} beds vacant</div>
        </div>
        <div className="kpi">
          <div className="kpi-label">April collection</div>
          <div className="kpi-value">{inrShort(collected)}<span style={{ fontSize: 14, color: 'var(--ink-3)', fontWeight: 500 }}> / {inrShort(expected)}</span></div>
          <div className="bar" style={{ marginTop: 12 }}><i style={{ width: collPct+'%', background: '#1c1917' }}/></div>
          <div className="kpi-sub">{collPct}% collected · ₹{today.toLocaleString('en-IN')} today</div>
        </div>
        <div className="kpi">
          <div className="kpi-label">Pending dues</div>
          <div className="kpi-value" style={{ color: dueResidents.some(r => r.status === 'overdue') ? 'var(--bad)' : 'var(--ink)' }}>{inrShort(totalDue)}</div>
          <div className="kpi-sub" style={{ marginTop: 14 }}>{dueResidents.length} residents · {dueResidents.filter(r => r.status === 'overdue').length} overdue</div>
        </div>
        <div className="kpi">
          <div className="kpi-label">Open issues</div>
          <div className="kpi-value">{openFeedback}</div>
          <div className="kpi-sub" style={{ marginTop: 14 }}>{store.feedback.filter(f => f.priority === 'high' && f.status !== 'resolved').length} high priority</div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        {/* Recent payments */}
        <div className="card">
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ font:'600 14px/1.2 var(--font)', letterSpacing:'-0.2px' }}>Recent payments</div>
            <button className="btn btn-ghost btn-sm">View all</button>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <table className="tbl">
              <thead><tr><th>Resident</th><th>Room</th><th>Method</th><th className="right">Amount</th><th>Date</th></tr></thead>
              <tbody>
                {store.payments.slice(0, 6).map(p => {
                  const r = store.residents.find(x => x.id === p.residentId) || {};
                  return (
                    <tr key={p.id}>
                      <td><div className="row-name"><Avatar name={p.name} size={26}/><div>{p.name}</div></div></td>
                      <td className="muted">{r.room || '—'}</td>
                      <td className="muted">{p.method}</td>
                      <td className="right num" style={{ fontWeight: 500 }}>{inr(p.amount)}</td>
                      <td className="muted num">{p.date.slice(5)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity feed */}
        <div className="card">
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ font:'600 14px/1.2 var(--font)', letterSpacing:'-0.2px' }}>Activity</div>
          </div>
          <div style={{ padding: '8px 0' }}>
            {ACTIVITY.map(a => (
              <div key={a.id} style={{ display:'flex', alignItems:'flex-start', gap: 12, padding: '10px 18px' }}>
                <div style={{ width: 28, height: 28, borderRadius: 14, background: 'var(--bg-2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize: 13, fontWeight: 600, color: 'var(--ink-2)', flexShrink:0 }}>{a.icon}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize: 13, color: 'var(--ink)', lineHeight: 1.4 }}>{a.text}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
        <div className="card">
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ font:'600 14px/1.2 var(--font)', letterSpacing:'-0.2px' }}>Needs attention</div>
            <span className="tag-pill">{dueResidents.length}</span>
          </div>
          <div style={{ padding: '8px 0' }}>
            {dueResidents.slice(0, 5).map(r => (
              <div key={r.id} style={{ display:'flex', alignItems:'center', gap: 12, padding: '10px 18px' }}>
                <Avatar name={r.name} size={30}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Room {r.room} · {SHARING_TYPES[r.share].label}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="num" style={{ fontSize: 13, fontWeight: 500 }}>{inr(r.dues)}</div>
                  <StatusBadge status={r.status}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ font:'600 14px/1.2 var(--font)', letterSpacing:'-0.2px' }}>Sharing breakdown</div>
          </div>
          <div style={{ padding: '14px 18px' }}>
            {[1,2,3,4].map(s => {
              const occ = store.residents.filter(r => r.share === s).length;
              const cap = Object.values(ROOM_MAP).filter(r => r.share === s).reduce((a,r) => a + r.capacity, 0);
              const t = SHARING_TYPES[s];
              const pct = Math.round(occ / cap * 100);
              return (
                <div key={s} style={{ marginBottom: 14 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom: 6, fontSize: 13 }}>
                    <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
                      <span style={{ width: 8, height: 8, borderRadius: 4, background: t.color, display:'inline-block' }}/>
                      <span>{t.label}</span>
                      <span style={{ color: 'var(--ink-3)' }}>· {inr(t.rent)}/mo</span>
                    </div>
                    <span className="num" style={{ color: 'var(--ink-3)' }}>{occ}/{cap}</span>
                  </div>
                  <div className="bar"><i style={{ width: pct+'%', background: t.color }}/></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────── RESIDENTS ───────────────────────────────
function ResidentsView({ store, setStore, push, openModal }) {
  const [filter, setFilter] = React.useState('all');
  const [search, setSearch] = React.useState('');

  const filtered = store.residents.filter(r => {
    if (filter === 'overdue' && r.status !== 'overdue') return false;
    if (filter === 'due' && !(r.status === 'due' || r.status === 'overdue' || r.status === 'partial')) return false;
    if (filter === 'paid' && r.status !== 'paid' && r.status !== 'advance') return false;
    if (search && !(r.name.toLowerCase().includes(search.toLowerCase()) || r.room.includes(search) || r.phone.includes(search))) return false;
    return true;
  });

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="h-page-title">Residents</h1>
          <p className="h-page-sub">{store.residents.length} residents across {PROPERTY.totalRooms} rooms</p>
        </div>
        <div style={{ display:'flex', gap: 8 }}>
          <button className="btn"><span style={{display:'flex'}}>{Icons.dl}</span>Export</button>
          <button className="btn btn-primary" onClick={() => openModal('add-resident')}><span style={{display:'flex'}}>{Icons.plus}</span>Add resident</button>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-wrap" style={{ flex: 'none', width: 280 }}>
          <span className="ic">{Icons.search}</span>
          <input className="input" placeholder="Search by name, room, phone…" value={search} onChange={(e)=>setSearch(e.target.value)}/>
        </div>
        {[['all','All'], ['paid','Paid'], ['due','Has dues'], ['overdue','Overdue']].map(([k,l]) => (
          <button key={k} className={`btn btn-sm ${filter===k?'btn-primary':''}`} onClick={()=>setFilter(k)}>{l}</button>
        ))}
        <div className="spacer"/>
        <button className="btn btn-sm"><span style={{display:'flex'}}>{Icons.filter}</span>More filters</button>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th>Resident</th><th>Room · Bed</th><th>Sharing</th><th>Joined</th>
              <th className="right">Rent</th><th className="right">Dues</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} style={{ cursor: 'pointer' }} onClick={() => openModal({ kind: 'resident-detail', id: r.id })}>
                <td>
                  <div className="row-name">
                    <Avatar name={r.name}/>
                    <div>
                      <div style={{ fontWeight: 500 }}>{r.name}</div>
                      <div className="meta">{r.phone} · {r.occupation.length > 30 ? r.occupation.slice(0, 30)+'…' : r.occupation}</div>
                    </div>
                  </div>
                </td>
                <td className="num">{r.room} · {r.bed}</td>
                <td><span className="tag-pill" style={{ borderColor: SHARING_TYPES[r.share].color+'40', color: SHARING_TYPES[r.share].color, background:'transparent' }}>{r.share === 1 ? 'Private' : `${r.share}-share`}</span></td>
                <td className="muted num">{r.joined}</td>
                <td className="right num">{inr(r.rent)}</td>
                <td className={`right num`} style={{ color: r.dues > 0 ? 'var(--bad)' : 'var(--ink-3)', fontWeight: r.dues > 0 ? 500 : 400 }}>{r.dues > 0 ? inr(r.dues) : '—'}</td>
                <td><StatusBadge status={r.status}/></td>
                <td><button className="btn btn-ghost btn-icon" onClick={(e) => { e.stopPropagation(); push('Menu opened', 'info'); }}>{Icons.more}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="empty">No residents match your filters.</div>}
      </div>
    </div>
  );
}

// ─────────────────────────────── ROOMS ───────────────────────────────
function RoomsView({ store, setStore, push, openModal }) {
  const [view, setView] = React.useState('grid');
  const [floor, setFloor] = React.useState(0); // 0 = all
  const floors = [1, 2, 3, 4];

  const roomsByFloor = floors.map(f => ({
    floor: f,
    rooms: Object.entries(ROOM_MAP).filter(([_, r]) => r.floor === f).map(([n, r]) => ({ ...r, number: n })),
  }));

  const occBy = (room) => store.residents.filter(r => r.room === room);
  const totals = {
    occupied: store.residents.length,
    vacant: PROPERTY.totalBeds - store.residents.length,
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="h-page-title">Rooms & beds</h1>
          <p className="h-page-sub">{PROPERTY.totalRooms} rooms · {totals.occupied} occupied · {totals.vacant} vacant beds</p>
        </div>
        <div style={{ display:'flex', gap: 8 }}>
          <div style={{ display:'flex', background:'var(--bg-2)', borderRadius: 6, padding: 2 }}>
            {[['grid','Grid'], ['table','Table']].map(([k,l]) => (
              <button key={k} className="btn btn-sm" style={{ background: view===k?'var(--surface)':'transparent', borderColor: view===k?'var(--border)':'transparent', boxShadow: view===k?'var(--shadow-sm)':'none' }} onClick={()=>setView(k)}>{l}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="toolbar">
        {[['All', 0], ...floors.map(f => ['Floor '+f, f])].map(([l, k]) => (
          <button key={l} className={`btn btn-sm ${floor===k?'btn-primary':''}`} onClick={()=>setFloor(k)}>{l}</button>
        ))}
        <div className="spacer"/>
        <div style={{ display:'flex', gap: 12, fontSize: 12, color: 'var(--ink-3)' }}>
          {[[1,'Private'],[2,'2-share'],[3,'3-share'],[4,'4-share']].map(([s,l]) => (
            <span key={s} style={{ display:'flex', alignItems:'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: 4, background: SHARING_TYPES[s].color }}/>{l}
            </span>
          ))}
        </div>
      </div>

      {view === 'grid' && (
        <div style={{ display:'flex', flexDirection:'column', gap: 24 }}>
          {roomsByFloor.filter(f => floor===0 || f.floor===floor).map(f => (
            <div key={f.floor}>
              <div className="section-title">Floor {f.floor}</div>
              <div style={{ display:'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
                {f.rooms.map(room => {
                  const residents = occBy(room.number);
                  const t = SHARING_TYPES[room.share];
                  const empty = room.capacity - residents.length;
                  return (
                    <div key={room.number} className="card" style={{ padding: 14, cursor: 'pointer', borderColor: empty > 0 ? t.color+'40' : 'var(--border)' }} onClick={() => openModal({ kind: 'room-detail', number: room.number })}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom: 10 }}>
                        <div>
                          <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.2px' }}>Room {room.number}</div>
                          <div style={{ fontSize: 11, color: 'var(--ink-3)', textTransform:'uppercase', letterSpacing: '0.04em', marginTop: 2 }}>{room.share === 1 ? 'Private' : `${room.share}-share`} · {inrShort(t.rent)}</div>
                        </div>
                        <span className="tag-pill" style={{ background: empty > 0 ? '#dcfce7' : 'var(--bg-2)', color: empty > 0 ? '#15803d' : 'var(--ink-3)', borderColor: 'transparent' }}>
                          {empty > 0 ? `${empty} bed${empty>1?'s':''} free` : 'Full'}
                        </span>
                      </div>
                      <div style={{ display:'grid', gridTemplateColumns: `repeat(${room.capacity}, 1fr)`, gap: 6, marginTop: 8 }}>
                        {Array.from({ length: room.capacity }).map((_, i) => {
                          const r = residents[i];
                          return (
                            <div key={i} style={{ height: 40, borderRadius: 6, background: r ? 'var(--bg-2)' : 'transparent', border: r ? '1px solid transparent' : '1px dashed var(--border-2)', display:'flex', alignItems:'center', justifyContent:'center', gap: 6, padding: '0 6px', overflow:'hidden' }}>
                              {r ? (<>
                                <Avatar name={r.name} size={22}/>
                                <span style={{ fontSize: 11, fontWeight: 500, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{r.name.split(' ')[0]}</span>
                              </>) : (
                                <span style={{ fontSize: 11, color: 'var(--ink-4)' }}>+ Bed {String.fromCharCode(65+i)}</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'table' && (
        <div className="card" style={{ overflow: 'hidden' }}>
          <table className="tbl">
            <thead><tr><th>Room</th><th>Floor</th><th>Sharing</th><th>Occupants</th><th className="right">Capacity</th><th>Status</th></tr></thead>
            <tbody>
              {Object.entries(ROOM_MAP).filter(([_, r]) => floor === 0 || r.floor === floor).map(([n, r]) => {
                const residents = occBy(n);
                return (
                  <tr key={n} style={{ cursor: 'pointer' }} onClick={() => openModal({ kind: 'room-detail', number: n })}>
                    <td style={{ fontWeight: 500 }}>Room {n}</td>
                    <td className="muted">Floor {r.floor}</td>
                    <td><span className="tag-pill" style={{ borderColor: SHARING_TYPES[r.share].color+'40', color: SHARING_TYPES[r.share].color, background:'transparent' }}>{r.share === 1 ? 'Private' : `${r.share}-share`}</span></td>
                    <td>
                      <div style={{ display:'flex', gap: 4 }}>
                        {residents.map(x => <Avatar key={x.id} name={x.name} size={22}/>)}
                      </div>
                    </td>
                    <td className="right num">{residents.length} / {r.capacity}</td>
                    <td>{residents.length === r.capacity ? <span className="badge" style={{ background:'var(--bg-2)', color:'var(--ink-3)' }}><span className="dot" style={{ background:'var(--ink-4)'}}/>Full</span> : <span className="badge" style={{ background:'#dcfce7', color:'#15803d' }}><span className="dot" style={{ background:'#22c55e'}}/>{r.capacity - residents.length} vacant</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { DashboardView, ResidentsView, RoomsView });
