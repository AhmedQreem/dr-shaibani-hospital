import React, { useState } from 'react';

export const hospitalInfo = {
  name: "مستشفى الدكتور عز الدين الشيباني التخصصي",
  subTitle: "جراحة الكلى والمسالك البولية والعقم وزراعة الكلى",
  emergencyPhone: "01-234567",
  directPhone: "01-765432",
  address: "صنعاء - اليمن"
};

export const doctorsData = [
  { id: 1, name: "د. عز الدين الشيباني", title: "استشاري أول وجراح الكلى والمسالك البولية", specialty: "جراحة الكلى والمسالك البولية والعقم وزراعة الكلى", availableDays: "السبت - الخميس" },
  { id: 2, name: "د. محمد أحمد الشامي", title: "استشاري أمراض وزراعة الكلى", specialty: "الفشل الكلوي وضغط الدم والغسيل الكلوي", availableDays: "الأحد - الأربعاء" },
  { id: 3, name: "د. سارة علي عبد الله", title: "أخصائية جراحة المناظير والتفتيت", specialty: "جراحة المناظير والدعامة وتفتيت الحصوات", availableDays: "السبت - الأربعاء" }
];

export const departmentsData = [
  { id: "urology", name: "جراحة الكلى والمسالك البولية", description: "وحدة متخصصة في جراحة المناظير، وتفتيت الحصوات، وأورام المسالك البولية وعقم الرجال." },
  { id: "nephrology", name: "أمراض وزراعة الكلى", description: "تشخيص ومتابعة أمراض الكلى المزمنة، الإعداد لزراعة الكلى، ووحدات غسيل كلى حديثة." },
  { id: "emergency", name: "الطوارئ والعناية المركزة", description: "استقبال الحالات الطارئة والحرجة على مدار 24 ساعة." }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [form, setForm] = useState({ patientName: '', phone: '', department: departmentsData[0].name, doctor: doctorsData[0].name, date: '' });
  const [createdBooking, setCreatedBooking] = useState(null);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setCreatedBooking({ ...form, bookingNumber: `EZ-${Math.floor(100000 + Math.random() * 900000)}` });
  };

  return (
    <div dir="rtl" style={{ fontFamily: 'Tahoma', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <header style={{ background: '#fff', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0' }}>
        <h1 style={{ fontSize: '18px' }}>{hospitalInfo.name}</h1>
        <nav style={{ display: 'flex', gap: '15px' }}>
          <button onClick={() => setActiveTab('home')}>الرئيسية</button>
          <button onClick={() => setActiveTab('departments')}>الأقسام والأطباء</button>
          <button onClick={() => setActiveTab('appointment')}>حجز موعد</button>
        </nav>
      </header>
      <main style={{ padding: '30px', maxWidth: '1000px', margin: '0 auto' }}>
        {activeTab === 'home' && (
          <div style={{ background: '#fff', padding: '30px', borderRadius: '20px' }}>
            <h2>رعاية طبية تخصصية بأعلى المعايير العالمية</h2>
            <p>أهلاً بكم في مستشفى الدكتور عز الدين الشيباني التخصصي. نقدم أفضل الخدمات في الكلى والمسالك البولية والعقم وزراعة الكلى.</p>
            <button onClick={() => setActiveTab('appointment')} style={{ background: '#0284c7', color: '#fff', padding: '10px 20px', border: 'none', borderRadius: '10px' }}>احجز موعداً الآن</button>
            <p>الطوارئ: {hospitalInfo.emergencyPhone}</p>
          </div>
        )}
        {activeTab === 'departments' && (
          <div>
            <h2>الأقسام الطبية</h2>
            {departmentsData.map(d => <div key={d.id} style={{ background: '#fff', padding: '20px', marginBottom: '10px', borderRadius: '12px' }}><h3>{d.name}</h3><p>{d.description}</p></div>)}
            <h2>نخبة الأطباء</h2>
            {doctorsData.map(doc => <div key={doc.id} style={{ background: '#fff', padding: '20px', marginBottom: '10px', borderRadius: '12px' }}><h3>{doc.name}</h3><p>{doc.title}</p><p>{doc.specialty}</p><p>أيام التواجد: {doc.availableDays}</p></div>)}
          </div>
        )}
        {activeTab === 'appointment' && (
          <div style={{ background: '#fff', padding: '30px', borderRadius: '20px' }}>
            {createdBooking ? <div><h2>تم تأكيد الحجز بنجاح!</h2><p>رقم الحجز: {createdBooking.bookingNumber}</p><p>المريض: {createdBooking.patientName}</p></div> : (
              <form onSubmit={handleBookingSubmit}>
                <h2>حجز موعد جديد</h2>
                <input required placeholder="اسم المريض" value={form.patientName} onChange={e => setForm({ ...form, patientName: e.target.value })} style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                <input required placeholder="رقم الهاتف" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                <select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} style={{ width: '100%', padding: '10px', marginBottom: '10px' }}>{departmentsData.map(d => <option key={d.id}>{d.name}</option>)}</select>
                <select value={form.doctor} onChange={e => setForm({ ...form, doctor: e.target.value })} style={{ width: '100%', padding: '10px', marginBottom: '10px' }}>{doctorsData.map(doc => <option key={doc.id}>{doc.name}</option>)}</select>
                <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                <button type="submit" style={{ width: '100%', background: '#0284c7', color: '#fff', padding: '12px', border: 'none', borderRadius: '10px' }}>تأكيد الحجز</button>
              </form>
            )}
          </div>
        )}
      </main>
      <footer style={{ background: '#0f172a', color: '#fff', padding: '20px', textAlign: 'center' }}>{hospitalInfo.name} - صنعاء اليمن</footer>
    </div>
  );
}
