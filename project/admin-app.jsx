// Admin shell — sidebar nav + topbar + active view router

function AdminApp({ density = 'comfortable', accent = '#1c1917' }) {
  const [tab, setTab] = React.useState('dashboard');
  const [modal, setModal] = React.useState(null);
  const { push, node: toastNode } = useToast();

  // Single store, mutated by interactions
  const [store, setStore] = React.useState(() => ({
    residents: RESIDENTS.map(r => ({ ...r })),
    payments: PAYMENTS.map(p => ({ ...p })),
    feedback: FEEDBACK.map(f => ({ ...f })),
  }));

  const openModal = (m) => setModal(m);
  const closeModal = () => setModal(null);

  // Apply accent override
  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--ink', accent);
  }, [accent]);

  const nav = [
    { id: 'dashboard',     label: 'Dashboard',      icon: Icons.home,  group: 'Overview' },
    { id: 'residents',     label: 'Residents',      icon: Icons.users, group: 'Manage', count: store.residents.length },
    { id: 'rooms',         label: 'Rooms & beds',   icon: Icons.beds,  group: 'Manage' },
    { id: 'rent',          label: 'Rent collection',icon: Icons.rupee, group: 'Money',  count: store.residents.filter(r => r.dues > 0).length, alert: true },
    { id: 'reminders',     label: 'Reminders',      icon: Icons.send,  group: 'Money' },
    { id: 'reservations',  label: 'Reservations',   icon: Icons.cal,   group: 'Flow',   count: RESERVATIONS.length },
    { id: 'vacating',      label: 'Vacating',       icon: Icons.exit,  group: 'Flow',   count: VACATING.length },
    { id: 'feedback',      label: 'Feedback',       icon: Icons.msg,   group: 'Flow',   count: store.feedback.filter(f => f.status !== 'resolved').length, alert: true },
    { id: 'reconciliation',label: 'Reconciliation', icon: Icons.chart, group: 'Reports' },
  ];

  const groups = [...new Set(nav.map(n => n.group))];
  const titleByTab = Object.fromEntries(nav.map(n => [n.id, n.label]));

  return (
    <div className="app" style={{ height: '100%', display: 'flex' }}>
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sb-brand">
          <div className="logo" style={{ background: accent !== '#1c1917' ? `linear-gradient(135deg, ${accent} 0%, ${accent}cc 100%)` : undefined }}>H</div>
          <div>
            <div className="name">Hostel Prototype</div>
            <div className="prop">{PROPERTY.name}</div>
          </div>
        </div>
        <nav style={{ flex: 1, overflow: 'auto' }}>
          {groups.map(g => (
            <div key={g} className="sb-section">
              <div className="sb-section-h">{g}</div>
              {nav.filter(n => n.group === g).map(n => (
                <div key={n.id} className={`nav-item ${tab===n.id?'active':''}`} onClick={() => setTab(n.id)}>
                  <span className="ic" style={{ display: 'inline-flex' }}>{n.icon}</span>
                  <span>{n.label}</span>
                  {n.count !== undefined && n.count > 0 && (
                    <span className="count" style={n.alert && tab !== n.id ? { background: '#fee2e2', color: '#b91c1c' } : {}}>{n.count}</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </nav>
        <div className="sb-footer">
          <div className="av">SK</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Sai Krishna</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>Owner · admin</div>
          </div>
          <button className="btn btn-ghost btn-icon" style={{ marginLeft: 'auto' }}>{Icons.cog}</button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="app-main" style={{ display: 'flex', flexDirection: 'column' }}>
        <header className="topbar">
          <div className="search-wrap">
            <span className="ic">{Icons.search}</span>
            <input className="input" placeholder="Search residents, rooms, payments…"/>
          </div>
          <div className="topbar-right">
            <button className="btn btn-ghost btn-icon" title="Notifications" style={{ position: 'relative' }}>
              {Icons.bell}
              <span style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, borderRadius: 4, background: '#ef4444', border: '1.5px solid #fff' }}/>
            </button>
            <div className="divider-v"/>
            <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>April 8, 2026</span>
          </div>
        </header>

        <div data-screen-label={`Admin · ${titleByTab[tab]}`} style={{ flex: 1, overflow: 'auto' }}>
          {tab === 'dashboard'      && <DashboardView      store={store} push={push}/>}
          {tab === 'residents'      && <ResidentsView      store={store} setStore={setStore} push={push} openModal={openModal}/>}
          {tab === 'rooms'          && <RoomsView          store={store} setStore={setStore} push={push} openModal={openModal}/>}
          {tab === 'rent'           && <RentView           store={store} setStore={setStore} push={push} openModal={openModal}/>}
          {tab === 'reminders'      && <RemindersView      store={store} push={push} openModal={openModal}/>}
          {tab === 'reservations'   && <ReservationsView   store={store} push={push} openModal={openModal}/>}
          {tab === 'vacating'       && <VacatingView       store={store} push={push} openModal={openModal}/>}
          {tab === 'feedback'       && <FeedbackView       store={store} setStore={setStore} push={push}/>}
          {tab === 'reconciliation' && <ReconciliationView store={store} push={push}/>}
        </div>
      </div>

      {/* MODALS */}
      {modal === 'add-resident' && <AddResidentModal store={store} setStore={setStore} onClose={closeModal} push={push}/>}
      {modal && modal.kind === 'mark-paid' && <MarkPaidModal store={store} setStore={setStore} residentId={modal.id} onClose={closeModal} push={push}/>}
      {modal && modal.kind === 'resident-detail' && <ResidentDetailModal store={store} residentId={modal.id} onClose={closeModal} push={push} openModal={openModal}/>}
      {modal && modal.kind === 'room-detail' && <RoomDetailModal store={store} setStore={setStore} number={modal.number} onClose={closeModal} push={push}/>}
      {modal === 'add-reservation' && <GenericInfoModal title="New reservation" sub="Create a booking for an incoming guest" onClose={closeModal}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          <div><div className="label">Guest name</div><input className="input" placeholder="Aditya Verma"/></div>
          <div><div className="label">Phone</div><input className="input" placeholder="98765 11234"/></div>
          <div><div className="label">Sharing</div><select className="select"><option>2-share — ₹11,500/mo</option><option>1-share — ₹16,500/mo</option><option>3-share — ₹9,000/mo</option><option>4-share — ₹7,500/mo</option></select></div>
          <div><div className="label">Move-in date</div><input className="input" type="date" defaultValue="2026-05-10"/></div>
          <div className="full"><div className="label">Source</div><select className="select"><option>NoBroker</option><option>Magicbricks</option><option>Walk-in</option><option>Reference</option><option>Instagram</option></select></div>
        </div>
      </GenericInfoModal>}
      {modal === 'initiate-vacate' && <GenericInfoModal title="Initiate vacate" sub="Start 30-day notice period for a resident" onClose={closeModal}>
        <div className="form-grid">
          <div className="full"><div className="label">Resident</div><select className="select">{store.residents.slice(0,6).map(r => <option key={r.id}>{r.name} · Room {r.room}</option>)}</select></div>
          <div><div className="label">Notice date</div><input className="input" type="date" defaultValue="2026-04-08"/></div>
          <div><div className="label">Vacate date</div><input className="input" type="date" defaultValue="2026-05-08"/></div>
          <div className="full"><div className="label">Reason</div><textarea className="textarea" placeholder="Moving to Bangalore for new job…"/></div>
        </div>
      </GenericInfoModal>}
      {modal === 'record-payment' && <GenericInfoModal title="Record payment" sub="Manual entry — receipt will be sent automatically" onClose={closeModal}>
        <div className="form-grid">
          <div className="full"><div className="label">Resident</div><select className="select">{store.residents.filter(r => r.dues > 0).map(r => <option key={r.id}>{r.name} · Room {r.room} · {inr(r.dues)} due</option>)}</select></div>
          <div><div className="label">Amount</div><input className="input" type="number" placeholder="11500"/></div>
          <div><div className="label">Method</div><select className="select"><option>UPI</option><option>Cash</option><option>Bank Transfer</option></select></div>
          <div className="full"><div className="label">Reference</div><input className="input" placeholder="UPI/426543287"/></div>
        </div>
      </GenericInfoModal>}
      {modal === 'bulk-remind' && <GenericInfoModal title="Send reminders" sub={`To ${store.residents.filter(r => r.dues > 0).length} residents with pending dues`} onClose={closeModal}>
        <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6 }}>This will send a personalized reminder via WhatsApp to all residents with pending April rent.</div>
      </GenericInfoModal>}
      {toastNode}
    </div>
  );
}

Object.assign(window, { AdminApp });
