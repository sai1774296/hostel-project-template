// Resident mobile app — iOS-style, runs inside an IOSDevice frame

function ResidentApp({ scenario = 'paid' }) {
  const [tab, setTab] = React.useState('home');
  const [me] = React.useState(() => {
    if (scenario === 'overdue') return RESIDENTS.find(r => r.id === 'R006');
    if (scenario === 'due') return RESIDENTS.find(r => r.id === 'R004');
    return RESIDENTS.find(r => r.id === 'R001');
  });
  const myPayments = PAYMENTS.filter(p => p.residentId === me.id).slice(0, 4);
  const t = SHARING_TYPES[me.share];

  const tabs = [
    { id: 'home', label: 'Home', icon: <Ic d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-7H10v7H4a1 1 0 01-1-1z" size={22}/> },
    { id: 'rent', label: 'Rent', icon: <Ic d="M7 5h10M7 9h10M9 5c2 0 5 1 5 4 0 4-5 4-7 4l7 6" size={22}/> },
    { id: 'help', label: 'Help', icon: <Ic d="M21 11.5a8.4 8.4 0 01-9 8.5 8.5 8.5 0 01-3.5-.7L3 21l1.7-5.5A8.5 8.5 0 1121 11.5z" size={22}/> },
    { id: 'me', label: 'Profile', icon: <Ic d={<><circle cx="12" cy="8" r="4"/><path d="M3 21c0-4.5 4-8 9-8s9 3.5 9 8"/></>} size={22}/> },
  ];

  return (
    <div style={{ height: '100%', display:'flex', flexDirection:'column', background: '#f2f2f7', fontFamily: '-apple-system, system-ui, sans-serif' }}>
      <div style={{ flex: 1, overflowY: 'auto', paddingTop: 56 }}>
        {tab === 'home' && <ResidentHome me={me} t={t} myPayments={myPayments}/>}
        {tab === 'rent' && <ResidentRent me={me} t={t} myPayments={myPayments}/>}
        {tab === 'help' && <ResidentHelp me={me}/>}
        {tab === 'me'   && <ResidentProfile me={me} t={t}/>}
      </div>
      <ResidentTabBar tabs={tabs} active={tab} setTab={setTab}/>
    </div>
  );
}

function ResidentTabBar({ tabs, active, setTab }) {
  return (
    <div style={{
      borderTop: '0.5px solid rgba(60,60,67,0.18)', background: 'rgba(248,248,250,0.92)',
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      display: 'flex', justifyContent: 'space-around', padding: '8px 0 24px',
    }}>
      {tabs.map(t => {
        const on = active === t.id;
        return (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            border:'none', background:'transparent', display:'flex', flexDirection:'column', alignItems:'center', gap: 3,
            color: on ? '#0a84ff' : '#8e8e93', cursor: 'pointer', padding: '4px 12px', flex: 1,
          }}>
            {t.icon}
            <span style={{ fontSize: 10, fontWeight: on ? 600 : 500, letterSpacing: 0.1 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function ResidentHome({ me, t, myPayments }) {
  const status = STATUS[me.status];
  return (
    <div style={{ padding: '0 16px 28px' }}>
      <div style={{ padding: '12px 4px 16px' }}>
        <div style={{ fontSize: 14, color: '#8e8e93', fontWeight: 500 }}>Hi, {me.name.split(' ')[0]}</div>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5, marginTop: 2 }}>{PROPERTY.name}</div>
      </div>

      {/* Rent card — hero */}
      <div style={{
        background: me.dues > 0 ? 'linear-gradient(135deg, #1c1917 0%, #44403c 100%)' : 'linear-gradient(135deg, #15803d 0%, #166534 100%)',
        color: '#fff', borderRadius: 18, padding: 18, marginBottom: 14,
        boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
      }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <span style={{ fontSize: 12, opacity: 0.7, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.4 }}>April 2026</span>
          <span style={{ fontSize: 11, padding: '3px 9px', borderRadius: 10, background: 'rgba(255,255,255,0.18)', fontWeight: 600 }}>{status.label}</span>
        </div>
        <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1, marginTop: 14, fontVariantNumeric:'tabular-nums' }}>
          {me.dues > 0 ? inr(me.dues) : inr(me.rent)}
        </div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>
          {me.dues > 0 ? `Due by April 5 · ${me.status === 'overdue' ? '38 days late' : '8 days late'}` : `Paid on ${me.paidOn} · receipt available`}
        </div>
        <button style={{
          width: '100%', height: 44, borderRadius: 10, marginTop: 16,
          background: '#fff', color: me.dues > 0 ? '#1c1917' : '#15803d',
          border: 'none', fontSize: 15, fontWeight: 600, fontFamily: 'inherit',
        }}>{me.dues > 0 ? 'Pay now' : 'View receipt'}</button>
      </div>

      {/* Quick actions */}
      <div style={{ display:'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 16 }}>
        {[
          ['Pay rent', '₹', '#0a84ff'],
          ['Raise issue', '!', '#ff9500'],
          ['Vacate', '→', '#ff3b30'],
          ['Receipts', '⎙', '#34c759'],
        ].map(([l, ic, col]) => (
          <div key={l} style={{ background:'#fff', borderRadius: 12, padding: 10, textAlign: 'center' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: col+'18', color: col, display:'flex', alignItems:'center', justifyContent:'center', margin: '2px auto 8px', fontSize: 18, fontWeight: 600 }}>{ic}</div>
            <div style={{ fontSize: 11, color: '#1c1c1e', fontWeight: 500 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* My room */}
      <div style={{ background:'#fff', borderRadius: 14, padding: 16, marginBottom: 12 }}>
        <div style={{ fontSize: 12, color: '#8e8e93', textTransform: 'uppercase', fontWeight: 600, letterSpacing: 0.4, marginBottom: 10 }}>My room</div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4 }}>Room {me.room} · Bed {me.bed}</div>
            <div style={{ fontSize: 13, color: '#8e8e93', marginTop: 2 }}>{t.label} · ₹{me.rent.toLocaleString('en-IN')} / month</div>
          </div>
          <span style={{ width: 36, height: 36, borderRadius: 10, background: t.color+'18', display:'flex', alignItems:'center', justifyContent:'center', color: t.color, fontWeight: 700, fontSize: 16 }}>{me.share}</span>
        </div>
      </div>

      {/* Recent payments */}
      <div style={{ background:'#fff', borderRadius: 14, marginBottom: 12 }}>
        <div style={{ padding: '14px 16px 8px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize: 12, color: '#8e8e93', textTransform: 'uppercase', fontWeight: 600, letterSpacing: 0.4 }}>Recent payments</span>
          <span style={{ fontSize: 13, color: '#0a84ff', fontWeight: 500 }}>See all</span>
        </div>
        {myPayments.length > 0 ? myPayments.map((p, i) => (
          <div key={p.id} style={{ display:'flex', alignItems:'center', padding: '10px 16px', borderTop: i === 0 ? 'none' : '0.5px solid rgba(60,60,67,0.1)' }}>
            <div style={{ width: 36, height: 36, borderRadius: 18, background:'#dcfce7', color:'#15803d', display:'flex', alignItems:'center', justifyContent:'center', fontWeight: 600, marginRight: 12 }}>₹</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{p.forMonth}</div>
              <div style={{ fontSize: 12, color: '#8e8e93' }}>{p.method} · {p.date}</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{inr(p.amount)}</div>
          </div>
        )) : <div style={{ padding: 20, textAlign: 'center', fontSize: 13, color: '#8e8e93' }}>No payments yet</div>}
      </div>

      {/* Notice */}
      <div style={{ background:'#fff7ed', border:'0.5px solid #fed7aa', borderRadius: 12, padding: 14, display:'flex', gap: 10 }}>
        <div style={{ fontSize: 18 }}>📣</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#9a3412' }}>Water tank cleaning · April 12</div>
          <div style={{ fontSize: 12, color: '#9a3412', opacity: 0.8, marginTop: 2 }}>No water from 10 AM to 2 PM. Plan accordingly.</div>
        </div>
      </div>
    </div>
  );
}

function ResidentRent({ me, t, myPayments }) {
  return (
    <div style={{ padding: '0 16px 28px' }}>
      <div style={{ padding: '12px 4px 16px' }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>Rent</div>
      </div>

      <div style={{ background: '#fff', borderRadius: 14, padding: 16, marginBottom: 12 }}>
        <div style={{ fontSize: 12, color: '#8e8e93', textTransform: 'uppercase', fontWeight: 600, letterSpacing: 0.4, marginBottom: 8 }}>This month</div>
        <div style={{ display:'flex', justifyContent:'space-between', padding:'6px 0' }}><span style={{ fontSize: 14 }}>Rent</span><span style={{ fontSize: 14, fontWeight: 500, fontVariantNumeric:'tabular-nums' }}>{inr(me.rent)}</span></div>
        <div style={{ display:'flex', justifyContent:'space-between', padding:'6px 0' }}><span style={{ fontSize: 14, color: '#8e8e93' }}>Paid</span><span style={{ fontSize: 14, fontWeight: 500, color: '#15803d', fontVariantNumeric:'tabular-nums' }}>{inr(me.rent - me.dues)}</span></div>
        <div style={{ height: 0.5, background: 'rgba(60,60,67,0.1)', margin: '8px 0' }}/>
        <div style={{ display:'flex', justifyContent:'space-between', padding:'6px 0' }}><span style={{ fontSize: 16, fontWeight: 600 }}>Due</span><span style={{ fontSize: 16, fontWeight: 700, color: me.dues > 0 ? '#b91c1c' : '#15803d', fontVariantNumeric:'tabular-nums' }}>{inr(me.dues)}</span></div>
        {me.dues > 0 && (
          <button style={{ width:'100%', height: 44, borderRadius: 10, background:'#0a84ff', color:'#fff', border:'none', fontSize: 15, fontWeight: 600, marginTop: 12, fontFamily: 'inherit' }}>Pay {inr(me.dues)} now</button>
        )}
      </div>

      <div style={{ background:'#fff', borderRadius: 14, padding: 16, marginBottom: 12 }}>
        <div style={{ fontSize: 12, color: '#8e8e93', textTransform: 'uppercase', fontWeight: 600, letterSpacing: 0.4, marginBottom: 10 }}>Deposit</div>
        <div style={{ display:'flex', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, fontVariantNumeric:'tabular-nums' }}>{inr(me.advance)}</div>
            <div style={{ fontSize: 12, color: '#8e8e93', marginTop: 2 }}>Refundable on vacating</div>
          </div>
          <span style={{ alignSelf:'flex-start', padding: '3px 9px', borderRadius: 10, background:'#dbeafe', color:'#1d4ed8', fontSize: 11, fontWeight: 600 }}>HELD</span>
        </div>
      </div>

      <div style={{ background:'#fff', borderRadius: 14 }}>
        <div style={{ padding: '14px 16px 8px', fontSize: 12, color: '#8e8e93', textTransform: 'uppercase', fontWeight: 600, letterSpacing: 0.4 }}>Payment history</div>
        {myPayments.map((p, i) => (
          <div key={p.id} style={{ padding: '12px 16px', borderTop: '0.5px solid rgba(60,60,67,0.1)', display:'flex', justifyContent:'space-between' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{p.forMonth}</div>
              <div style={{ fontSize: 12, color: '#8e8e93', marginTop: 2 }}>{p.date} · {p.method}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize: 14, fontWeight: 600, fontVariantNumeric:'tabular-nums' }}>{inr(p.amount)}</div>
              <div style={{ fontSize: 11, color: '#0a84ff', marginTop: 2 }}>Receipt</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResidentHelp({ me }) {
  const myFb = FEEDBACK.find(f => f.residentId === me.id) || FEEDBACK[0];
  return (
    <div style={{ padding: '0 16px 28px' }}>
      <div style={{ padding: '12px 4px 16px' }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>Help</div>
      </div>

      <button style={{ width: '100%', background: '#0a84ff', color:'#fff', border:'none', borderRadius: 12, padding: 14, fontSize: 15, fontWeight: 600, marginBottom: 14, fontFamily: 'inherit', display:'flex', alignItems:'center', justifyContent:'center', gap: 8 }}>+ Raise new issue</button>

      <div style={{ fontSize: 12, color: '#8e8e93', textTransform: 'uppercase', fontWeight: 600, letterSpacing: 0.4, padding: '6px 4px 8px' }}>My tickets</div>
      <div style={{ background:'#fff', borderRadius: 14 }}>
        {[myFb, ...FEEDBACK.slice(2, 4)].map((f, i) => (
          <div key={i} style={{ padding: 14, borderTop: i === 0 ? 'none' : '0.5px solid rgba(60,60,67,0.1)' }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 9, background: f.status === 'resolved' ? '#dcfce7' : f.status === 'in_progress' ? '#dbeafe' : '#fef9c3', color: f.status === 'resolved' ? '#15803d' : f.status === 'in_progress' ? '#1d4ed8' : '#a16207', fontWeight: 600 }}>{f.status.replace('_', ' ')}</span>
              <span style={{ fontSize: 12, color: '#8e8e93' }}>{f.date.slice(5)}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, marginTop: 4 }}>{f.subject}</div>
            <div style={{ fontSize: 12, color: '#8e8e93', marginTop: 4, lineHeight: 1.4 }}>{f.message}</div>
            {f.replies > 0 && <div style={{ fontSize: 12, color: '#0a84ff', marginTop: 6, fontWeight: 500 }}>{f.replies} reply{f.replies>1?'s':''}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ResidentProfile({ me, t }) {
  return (
    <div style={{ padding: '0 16px 28px' }}>
      <div style={{ padding: '12px 4px 16px' }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>Profile</div>
      </div>

      <div style={{ background: '#fff', borderRadius: 14, padding: 18, marginBottom: 12, display:'flex', alignItems:'center', gap: 14 }}>
        <Avatar name={me.name} size={56}/>
        <div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{me.name}</div>
          <div style={{ fontSize: 13, color: '#8e8e93', marginTop: 2 }}>{me.occupation}</div>
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 14, marginBottom: 12 }}>
        {[
          ['Phone', me.phone],
          ['Hometown', me.hometown],
          ['Joined', me.joined],
          ['Room · Bed', `${me.room} · ${me.bed}`],
          ['Sharing', t.label],
          ['Monthly rent', inr(me.rent)],
        ].map(([k, v], i) => (
          <div key={k} style={{ padding: '12px 16px', borderTop: i === 0 ? 'none' : '0.5px solid rgba(60,60,67,0.1)', display:'flex', justifyContent:'space-between' }}>
            <span style={{ fontSize: 14, color: '#8e8e93' }}>{k}</span>
            <span style={{ fontSize: 14, fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>

      <div style={{ background:'#fff', borderRadius: 14, marginBottom: 12 }}>
        {['Notifications','Payment methods','Documents','Owner contact'].map((k, i) => (
          <div key={k} style={{ padding: '14px 16px', borderTop: i === 0 ? 'none' : '0.5px solid rgba(60,60,67,0.1)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontSize: 14 }}>{k}</span>
            <span style={{ fontSize: 16, color: '#c7c7cc' }}>›</span>
          </div>
        ))}
      </div>

      <button style={{ width:'100%', padding: 14, background:'#fff', border:'none', borderRadius: 14, color: '#ff3b30', fontSize: 15, fontWeight: 500, fontFamily: 'inherit' }}>Sign out</button>
    </div>
  );
}

Object.assign(window, { ResidentApp });
