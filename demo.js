/* =====================================================================
   CJx Travel Log — โหมด Demo (สำหรับทดลองใช้/รีวิวหน้าตา)
   ---------------------------------------------------------------------
   ทำอะไร
     · แทน Supabase ด้วยฐานข้อมูลปลอมในเครื่อง (localStorage) — ไม่ต่อเน็ต
     · แทน GPS ด้วยรถจำลองที่วิ่งวนในกรุงเทพฯ กดหยุด/วิ่งได้เอง
     · ย่อเวลา "แวะเกิน 30 นาที" เหลือ 1 นาที เพื่อให้ทดสอบได้ในไม่กี่นาที
     · AI อ่านรูป (OCR) ตอบค่าจำลอง — ไม่ส่งรูปออกไปที่ไหน

   ไฟล์นี้ไม่ถูกโหลดเลยถ้าไม่ได้เปิดโหมด Demo
   ตอน deploy ใช้งานจริงลบไฟล์นี้ได้ (index.html จะข้ามไปเอง)

   ข้อมูลสาขาในนี้เป็นของจริง (ตัดมา 36 สาขาย่านกรุงเทพฯ จาก sql/02c_stores.sql)
   ส่วนชื่อพนักงาน/ทะเบียนรถ/โควต้า เป็นข้อมูลสมมติ
   ===================================================================== */

const DB_KEY = 'tl.demo.db';
const SESS_KEY = 'tl.demo.session';

/* ------------------------------------------------------------ ข้อมูลตั้งต้น */
const STORES = [
  ['CJX00013', 'ซอย วปอ.11', 'CJX', 13.671266, 100.288008],
  ['CJX00014', 'ซอยนวลทอง', 'CJX', 13.681685, 100.300010],
  ['CJX00015', 'นาคบำรุง', 'CJX', 13.671198, 100.327767],
  ['CJX00019', 'คลองราษฎร์สามัคคี', 'CJX', 13.607783, 100.300231],
  ['CJX00035', 'ซอยวัดนางสาว', 'CJX', 13.664956, 100.273486],
  ['CJX00038', 'ซอยเพชรเกษม 130', 'CJX', 13.711479, 100.288382],
  ['CJX00042', 'กานดา นาดี', 'CJX', 13.582553, 100.307951],
  ['CJX00047', 'บ้านวันดี ซอยศรีเมือง', 'CJX', 13.574064, 100.264079],
  ['CJX00064', 'ตลาดนัดบัวศรี', 'CJX', 13.624886, 100.280659],
  ['CJX00066', 'เอื้ออาทรศาลายา 3', 'CJX', 13.802235, 100.272623],
  ['CJX00071', 'ศรีด่าน 22', 'CJX', 13.642761, 100.651432],
  ['CJX00074', 'ซอยบางเลน 21', 'CJX', 13.843359, 100.435782],
  ['CJX00076', 'พหลโยธิน 66', 'CJX', 13.948128, 100.625551],
  ['CJX00077', 'บุญศิริ', 'CJX', 13.609334, 100.599241],
  ['CJX00081', 'แจ้งวัฒนะ 6', 'CJX', 13.883864, 100.587061],
  ['CJX00082', 'สุเหร่าคลองหนึ่ง', 'CJX', 13.842401, 100.707154],
  ['CJX00085', 'รามอินทรา 65 แยก 2', 'CJX', 13.850327, 100.651842],
  ['CJX00087', 'ด่านสำโรง 42', 'CJX', 13.638655, 100.614652],
  ['CJX00092', 'หมู่บ้านมิตรประชา', 'CJX', 13.936078, 100.540305],
  ['CJX00094', 'ซอยสุภาพงษ์ 3', 'CJX', 13.691989, 100.639459],
  ['CJX00096', 'ซอยทวีวัฒนา 25', 'CJX', 13.770245, 100.332673],
  ['CJX00097', 'ตลาดมิ่ง', 'CJX', 13.656562, 100.606814],
  ['CJX00098', 'ตลาดอ่อนนุช 65', 'CJX', 13.725838, 100.681601],
  ['CJX00101', 'บางไผ่ ซอย 17', 'CJX', 13.828773, 100.492300],
  ['CJX00102', 'ศิริเกษม', 'CJX', 13.737164, 100.364122],
  ['CJX00104', 'ซอยมหาชัย', 'CJX', 13.632278, 100.692417],
  ['CJX00125', 'กระทุ่มล้ม 19', 'CJX', 13.735329, 100.323119],
  ['TH000530', 'เพชรคลองบัว', 'TD', 13.792723, 100.422612],
  ['TH000533', 'ข้าวสาร', 'TD', 13.820483, 100.650997],
  ['TH000696', 'ลุงเป๊ก', 'TD', 13.854245, 100.682332],
  ['TH000794', 'แหม่ม', 'TD', 13.576033, 100.525382],
  ['TH001421', 'ประไพการค้า', 'TD', 13.671611, 100.496104],
  ['TH001687', 'แมมมอธ มาร์ท', 'TD', 13.835934, 100.619613],
  ['TH002543', 'ศรีทองสุข', 'TD', 13.605078, 100.670927],
  ['TH002905', 'บริษัท เฮดสตาร์ท พร็อพเพอร์ตี้ส์ จำกัด', 'TD', 13.577218, 100.361648],
  ['TH003248', 'ณราชัย สินใหม', 'TD', 13.601612, 100.643190],
  ['TH003628', 'ร้านวิมลทิพย์', 'TD', 13.588914, 100.268278],
];

const USER_ID = '00000000-0000-4000-8000-000000000001';
const MONTH = new Date().toISOString().slice(0, 7) + '-01';

function seed() {
  return {
    profiles: [{
      id: USER_ID,
      email: '80011786@pin.cjx.local',        // อีเมลเทียม ใช้ล็อกอินเท่านั้น
      contact_email: 'somchai.te@cjmart.co.th',  // อีเมลจริง ใช้ติดต่อ
      full_name: 'สมชาย ทดสอบระบบ', employee_code: '80011786',
      cost_center_code: 'CXLCT00000',
      supervisor_employee_code: '80009123',
      role: 'admin', is_supervisor: true, login_mode: 'pin',
      must_change_pin: false, active: true,
    }],
    vehicles: [
      { id: 'v-1', user_id: USER_ID, ownership: 'company', plate: '2กก7789',
        province_id: 1, province_name: 'กรุงเทพมหานคร', brand_id: 1, brand_name: 'Toyota',
        model_id: 101, model_name: 'Hilux Revo', fuel_type: 'DIESEL', fuel_name: 'ดีเซล (B7)',
        fleet_card_no: '7012345678', is_primary: true, is_backup: false,
        approval_status: 'approved', active: true },
      { id: 'v-2', user_id: USER_ID, ownership: 'personal', plate: '5ขค1234',
        province_id: 2, province_name: 'นครปฐม', brand_id: 3, brand_name: 'Honda',
        model_id: 301, model_name: 'City', fuel_type: 'GASOHOL95', fuel_name: 'แก๊สโซฮอล์ 95',
        fleet_card_no: null, is_primary: false, is_backup: true,
        approval_status: 'approved', active: false,
        // หมดกำหนดไปแล้ว -> โมดูล "วันนี้ใช้รถสำรอง" ต้องไม่แสดง
        // กดปุ่ม "รถสำรอง" ในแถบ Demo เพื่อสลับดูตอนที่ยังใช้ได้
        use_from: new Date(Date.now() - 12 * 864e5).toISOString().slice(0, 10),
        use_to: new Date(Date.now() - 5 * 864e5).toISOString().slice(0, 10) },
    ],
    cost_centers: [
      { code: 'CXACC00000', name: 'Accounting & Finance', sort: 10, active: true },
      { code: 'CXCEO00000', name: 'CEO Office', sort: 20, active: true },
      { code: 'CXCMC00000', name: 'COMMERCIAL', sort: 30, active: true },
      { code: 'CXHRO00000', name: 'PEOPLE', sort: 50, active: true },
      { code: 'CXLCT00000', name: 'Site Expansion', sort: 60, active: true },
      { code: 'CXLCT00001', name: 'Site Acquisition', sort: 70, active: true },
      { code: 'CXOPS00000', name: 'Store Operation', sort: 90, active: true },
      { code: 'CXSCM00000', name: 'Supply Chain', sort: 100, active: true },
    ],
    provinces: [
      { id: 1, name_th: 'กรุงเทพมหานคร' }, { id: 2, name_th: 'นครปฐม' },
      { id: 3, name_th: 'นนทบุรี' }, { id: 4, name_th: 'ปทุมธานี' },
      { id: 5, name_th: 'สมุทรปราการ' }, { id: 6, name_th: 'สมุทรสาคร' },
      { id: 7, name_th: 'ชลบุรี' }, { id: 8, name_th: 'ระยอง' },
      { id: 9, name_th: 'ขอนแก่น' }, { id: 10, name_th: 'เชียงใหม่' },
      { id: 11, name_th: 'นครราชสีมา' }, { id: 12, name_th: 'สงขลา' },
    ],
    vehicle_brands: [
      { id: 1, name: 'Toyota', sort: 10, active: true },
      { id: 2, name: 'Isuzu', sort: 20, active: true },
      { id: 3, name: 'Honda', sort: 30, active: true },
      { id: 4, name: 'Mitsubishi', sort: 40, active: true },
      { id: 5, name: 'Nissan', sort: 50, active: true },
      { id: 13, name: 'BYD', sort: 130, active: true },
    ],
    vehicle_models: [
      { id: 101, brand_id: 1, name: 'Hilux Revo', sort: 10, active: true },
      { id: 102, brand_id: 1, name: 'Fortuner', sort: 20, active: true },
      { id: 103, brand_id: 1, name: 'Yaris Ativ', sort: 30, active: true },
      { id: 201, brand_id: 2, name: 'D-Max', sort: 10, active: true },
      { id: 202, brand_id: 2, name: 'MU-X', sort: 20, active: true },
      { id: 301, brand_id: 3, name: 'City', sort: 10, active: true },
      { id: 302, brand_id: 3, name: 'Civic', sort: 20, active: true },
      { id: 401, brand_id: 4, name: 'Triton', sort: 10, active: true },
      { id: 501, brand_id: 5, name: 'Navara', sort: 10, active: true },
      { id: 1301, brand_id: 13, name: 'Atto 3', sort: 10, active: true },
    ],
    fuel_types: [
      { code: 'GASOHOL91', name_th: 'แก๊สโซฮอล์ 91', sort: 10, active: true },
      { code: 'GASOHOL95', name_th: 'แก๊สโซฮอล์ 95', sort: 20, active: true },
      { code: 'E20', name_th: 'แก๊สโซฮอล์ E20', sort: 30, active: true },
      { code: 'E85', name_th: 'แก๊สโซฮอล์ E85', sort: 40, active: true },
      { code: 'DIESEL', name_th: 'ดีเซล (B7)', sort: 60, active: true },
      { code: 'B20', name_th: 'ไบโอดีเซล B20', sort: 80, active: true },
      { code: 'EV', name_th: 'EV (รถไฟฟ้า)', sort: 90, active: true },
    ],
    job_types: [
      { code: 'INSPECT', name_th: 'ตรวจสาขา', billable: true, needs_store: true, requires_note: false, sort: 10, active: true },
      { code: 'FAIR', name_th: 'งานแฟร์', billable: true, needs_store: false, requires_note: false, sort: 20, active: true },
      { code: 'SETUP', name_th: 'Set-up สาขา', billable: true, needs_store: true, requires_note: false, sort: 30, active: true },
      { code: 'WAREHOUSE', name_th: 'ไปคลัง', billable: true, needs_store: false, requires_note: false, sort: 40, active: true },
      { code: 'HOME', name_th: 'กลับที่พักหรือภูมิลำเนา', billable: false, needs_store: false, requires_note: false, sort: 50, active: true },
      { code: 'REPAIR', name_th: 'งานซ่อม', billable: true, needs_store: true, requires_note: false, sort: 60, active: true },
      { code: 'HQ', name_th: 'ไป HQ', billable: true, needs_store: false, requires_note: false, sort: 70, active: true },
      { code: 'TRAINING', name_th: 'อบรม', billable: true, needs_store: false, requires_note: false, sort: 80, active: true },
      { code: 'MEETING', name_th: 'ประชุม', billable: true, needs_store: false, requires_note: false, sort: 90, active: true },
      { code: 'CLOSE_STORE', name_th: 'ปิดสาขา', billable: true, needs_store: true, requires_note: false, sort: 100, active: true },
      { code: 'SURVEY', name_th: 'สำรวจพื้นที่', billable: true, needs_store: false, requires_note: false, sort: 110, active: true },
      { code: 'GOV', name_th: 'ติดต่อหน่วยงานราชการ', billable: true, needs_store: false, requires_note: false, sort: 120, active: true },
      { code: 'MARKETING', name_th: 'Marketing', billable: true, needs_store: false, requires_note: false, sort: 130, active: true },
      { code: 'OTHER', name_th: 'อื่นๆ (ระบุเหตุผล)', billable: true, needs_store: false, requires_note: true, sort: 900, active: true },
    ],
    stores: STORES.map(([code, name, chain, lat, lng]) => ({
      code, name, chain, lat, lng, legacy_code: null, active: true })),
    alerts: [
      { id: 'a-1', to_user: USER_ID, kind: 'quota_near', severity: 'warn',
        title: 'โควต้า Fleet card เดือนนี้ใช้ไป 86%',
        body: 'ใช้ไป 103.5 จาก 120 ลิตร เหลือ 16.5 ลิตร\nเมื่อเติมครบโควต้าแล้ว ส่วนที่เกินบริษัทจะหักจากเงินเดือนในเดือนสิ้นไตรมาส',
        created_at: new Date(Date.now() - 3 * 36e5).toISOString(), read_at: null },
      { id: 'a-2', to_user: USER_ID, kind: 'vehicle_expiring', severity: 'warn',
        title: 'รถสำรอง 5ขค1234 ใกล้หมดกำหนดใช้งาน',
        body: 'ถ้ายังต้องใช้ต่อ กรุณายื่นคำขอต่ออายุให้หัวหน้าอนุมัติ',
        created_at: new Date(Date.now() - 26 * 36e5).toISOString(), read_at: null },
      { id: 'a-3', to_user: USER_ID, kind: 'not_closed_2200', severity: 'critical',
        title: 'เมื่อวาน 22:00 ยังไม่ได้ปิดงาน — ระบบแจ้งหัวหน้าแล้ว',
        body: 'ระบบปิดงานให้อัตโนมัติที่ 23:59 และติดธงไว้ให้หัวหน้าตรวจ',
        created_at: new Date(Date.now() - 30 * 36e5).toISOString(),
        read_at: new Date(Date.now() - 20 * 36e5).toISOString() },
    ],
    change_requests: [
      { id: 'cr-1', user_id: USER_ID, approver_employee_code: '80009123',
        type: 'plate', field_label: 'เปลี่ยนทะเบียนรถ',
        old_value: '2กก7788', new_value: '2กก7789',
        reason: 'กรอกผิดตอนลงทะเบียนครั้งแรก เลขท้ายเป็น 9 ไม่ใช่ 8',
        status: 'approved', created_at: new Date(Date.now() - 8 * 864e5).toISOString(),
        decision_note: 'ตรวจกับเล่มทะเบียนแล้วถูกต้อง' },
      { id: 'cr-2', user_id: USER_ID, approver_employee_code: '80011786',
        type: 'fleet_card', field_label: 'เปลี่ยนเลข Fleet card',
        old_value: '7012345670', new_value: null, reason_code: 'damaged',
        reason: 'แถบแม่เหล็กชำรุด รูดที่ปั๊มไม่ผ่านมา 3 วันแล้ว',
        status: 'pending', created_at: new Date(Date.now() - 20 * 36e5).toISOString() },
      { id: 'cr-3', user_id: USER_ID, approver_employee_code: '80011786',
        type: 'quota', field_label: 'ขอเพิ่มโควต้าน้ำมัน',
        old_value: '120.0 ลิตร/เดือน', new_value: '160',
        reason: 'ได้รับมอบหมายดูแลสาขาเพิ่ม 6 สาขาในนครปฐม',
        status: 'pending', created_at: new Date(Date.now() - 5 * 36e5).toISOString() },
      { id: 'cr-4', user_id: USER_ID, approver_employee_code: '80009123',
        type: 'fleet_card', field_label: 'เปลี่ยนเลข Fleet card',
        old_value: '7012345600', new_value: null, reason_code: 'lost', reason: 'บัตรหาย',
        status: 'approved', fulfillment_status: 'issued', issued_value: '7012345699',
        fleet_card_pin_enc: 'demo', created_at: new Date(Date.now() - 3 * 864e5).toISOString() },
    ],
    consents: [],
    work_sessions: [{
      id: 's-old-1', user_id: USER_ID, vehicle_id: 'v-1', status: 'ended',
      start_at: new Date(Date.now() - 864e5 - 9 * 36e5).toISOString(),
      end_at: new Date(Date.now() - 864e5 - 2 * 36e5).toISOString(),
      odo_start: 128470, odo_end: 128612, gps_distance_m: 139400, point_count: 842,
      start_lat: 13.735329, start_lng: 100.323119,
      end_lat: 13.737164, end_lng: 100.364122,
    }, {
      id: 's-old-2', user_id: USER_ID, vehicle_id: 'v-1', status: 'auto_closed',
      start_at: new Date(Date.now() - 3 * 864e5 - 9 * 36e5).toISOString(),
      end_at: new Date(Date.now() - 3 * 864e5 - 1 * 36e5).toISOString(),
      odo_start: 128300, odo_end: 128392, gps_distance_m: 88600, point_count: 512,
      start_lat: 13.735329, start_lng: 100.323119,
      end_lat: 13.737164, end_lng: 100.364122,
    }],
    session_points: [],
    stops: [
      { id: 'st-1', session_id: 's-old-1', seq: 1, job_type_code: 'INSPECT',
        store_code: 'CJX00125', store_name: 'กระทุ่มล้ม 19',
        arrive_at: new Date(Date.now() - 864e5 - 8 * 36e5).toISOString(),
        depart_at: new Date(Date.now() - 864e5 - 7 * 36e5).toISOString(),
        arrive_lat: 13.735329, arrive_lng: 100.323119, source: 'manual' },
      { id: 'st-2', session_id: 's-old-1', seq: 2, job_type_code: 'REPAIR',
        store_code: 'CJX00102', store_name: 'ศิริเกษม',
        arrive_at: new Date(Date.now() - 864e5 - 5 * 36e5).toISOString(),
        depart_at: new Date(Date.now() - 864e5 - 4 * 36e5).toISOString(),
        arrive_lat: 13.737164, arrive_lng: 100.364122, source: 'manual' },
      { id: 'st-3', session_id: 's-old-1', seq: 3, job_type_code: 'OTHER',
        job_note: 'พัก / ธุระส่วนตัว', dwell_minutes: 42,
        arrive_at: new Date(Date.now() - 864e5 - 6 * 36e5).toISOString(),
        depart_at: new Date(Date.now() - 864e5 - 5.3 * 36e5).toISOString(),
        arrive_lat: 13.7305, arrive_lng: 100.3402, source: 'auto_dwell' },
    ],
    fuel_records: [{ id: 'f-1', session_id: 's-old-1', liters: 41.5, amount_thb: 1287,
      price_per_liter: 31.01, station: 'PT สาขาพุทธมณฑล สาย 4',
      filled_at: new Date(Date.now() - 864e5 - 3 * 36e5).toISOString(), paid_by: 'fleet_card' }],
    media: [],
    employee_import_batches: [
      { id: 'b-1', label: 'รายชื่อและLv. อัพเดท 10.07.2026.xlsx', effective_date: '2026-07-10',
        rows_total: 2476, rows_inserted: 2476, rows_changed: 0, rows_left: 0,
        imported_at: new Date(Date.now() - 42 * 864e5).toISOString() },
    ],
    v_store_health: [
      { chain: 'CJX', stores_total: 242, stores_active: 242, with_geo: 221, missing_geo: 21,
        last_synced_at: new Date(Date.now() - 5 * 36e5).toISOString() },
      { chain: 'TD', stores_total: 2180, stores_active: 2180, with_geo: 2180, missing_geo: 0,
        last_synced_at: new Date(Date.now() - 5 * 36e5).toISOString() },
    ],
    // ยอดที่เติมไปแล้วก่อนหน้านี้ในเดือนนี้ (ยังไม่รวมใบเสร็จใน fuel_records)
    // ตั้งไว้ให้เริ่มต้นอยู่ในสถานะ "ใกล้เต็มโควต้า" เพื่อให้เห็นข้อความเตือน
    _quota: { quota: 120, used: 62, unit: 'liters' },
  };
}

/* ------------------------------------------------------------------ ที่เก็บ */
let db = null;
function load() {
  try { db = JSON.parse(localStorage.getItem(DB_KEY)); } catch { db = null; }
  if (!db || !db.profiles) db = seed();
  return db;
}
function save() {
  try {
    // จุดพิกัดมีเป็นพัน — เก็บแค่ท้าย ๆ ไว้พอวาดเส้นทาง ไม่ให้ localStorage เต็ม
    const slim = { ...db, session_points: (db.session_points || []).slice(-2500) };
    localStorage.setItem(DB_KEY, JSON.stringify(slim));
  } catch (e) { console.warn('demo save', e.message); }
}
export function resetDemoData() { localStorage.removeItem(DB_KEY); }

const PK = { stores: 'code', cost_centers: 'code', fuel_types: 'code', job_types: 'code', claim_recipients: 'user_id' };
const wait = (ms) => new Promise(r => setTimeout(r, ms));
const clone = (x) => JSON.parse(JSON.stringify(x));

function hav(a, b, c, d) {
  const R = 6371000, rad = x => x * Math.PI / 180;
  const dLa = rad(c - a), dLo = rad(d - b);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(dLo / 2) ** 2;
  return R * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/* ---------------------------------------------------- ตัวเลียนแบบ query builder */
class Q {
  constructor(name) { this.n = name; this.f = []; this.op = 'select'; this.ord = null; this.rng = null; this.lim = null; }
  select() { return this; }
  eq(k, v) { this.f.push(r => String(r[k]) === String(v)); return this; }
  neq(k, v) { this.f.push(r => String(r[k]) !== String(v)); return this; }
  gte(k, v) { this.f.push(r => r[k] >= v); return this; }
  lte(k, v) { this.f.push(r => r[k] <= v); return this; }
  in(k, a) { const s = (a || []).map(String); this.f.push(r => s.includes(String(r[k]))); return this; }
  is(k, v) { this.f.push(r => v === null ? (r[k] == null) : r[k] === v); return this; }
  order(k, o) { this.ord = { k, asc: !o || o.ascending !== false }; return this; }
  range(a, b) { this.rng = [a, b]; return this; }
  limit(n) { this.lim = n; return this; }
  single() { this.one = true; return this; }
  maybeSingle() { this.one = true; return this; }
  upsert(rows, o) { this.op = 'upsert'; this.p = rows; this.o = o || {}; return this; }
  insert(rows) { this.op = 'insert'; this.p = rows; return this; }
  update(row) { this.op = 'update'; this.p = row; return this; }
  delete() { this.op = 'delete'; return this; }
  then(res, rej) { return this._run().then(res, rej); }
  catch(f) { return this._run().catch(f); }

  async _run() {
    await wait(60 + Math.random() * 90);           // ให้รู้สึกเหมือนเรียกเซิร์ฟเวอร์จริง
    const t = db[this.n] || (db[this.n] = []);
    const pk = PK[this.n] || 'id';
    const pass = r => this.f.every(fn => fn(r));

    if (this.op === 'select') {
      let out = t.filter(pass);
      if (this.ord) {
        const { k, asc } = this.ord;
        out = out.slice().sort((a, b) => {
          const x = a[k], y = b[k];
          if (x === y) return 0;
          return (x > y ? 1 : -1) * (asc ? 1 : -1);
        });
      }
      if (this.rng) out = out.slice(this.rng[0], this.rng[1] + 1);
      if (this.lim != null) out = out.slice(0, this.lim);
      return { data: this.one ? (clone(out[0]) || null) : clone(out), error: null, count: out.length };
    }

    // จำลอง trigger ฝั่งฐานข้อมูล: เลขบัญชีเก็บแค่ 4 ตัวท้าย + ล้างการตรวจ
    if (this.n === 'claim_recipients') (Array.isArray(this.p) ? this.p : [this.p]).forEach(r => {
      if (r && r.bank_account_no) { r.bank_account_last4 = String(r.bank_account_no).slice(-4);
        r.bank_account_enc = 'demo'; r.verified_at = null; delete r.bank_account_no; } });
    const rows = Array.isArray(this.p) ? this.p : [this.p];
    if (this.op === 'insert' || this.op === 'upsert') {
      const saved = [];
      for (const raw of rows) {
        const r = clone(raw);
        saved.push(r);
        // session_points ชนกันที่ (session_id, at) ไม่ได้ใช้ id
        if (this.n === 'session_points') {
          if (!t.some(x => x.session_id === r.session_id && x.at === r.at)) t.push(r);
          continue;
        }
        const i = r[pk] != null ? t.findIndex(x => String(x[pk]) === String(r[pk])) : -1;
        if (i >= 0) {
          if (this.op === 'insert') return { data: null, error: { message: 'duplicate key' } };
          if (!this.o?.ignoreDuplicates) t[i] = { ...t[i], ...r };
        } else {
          if (r[pk] == null) r[pk] = 'x-' + Math.random().toString(36).slice(2, 10);
          t.push(r);
        }
      }
      save();
      // คืนแถวที่บันทึกจริง (มี id ที่สร้างให้) และเคารพ .single() เหมือน Supabase
      return { data: this.one ? clone(saved[0]) : clone(saved), error: null };
    }
    if (this.op === 'update') {
      let n = 0;
      t.forEach((r, i) => { if (pass(r)) { t[i] = { ...r, ...clone(this.p) }; n++; } });
      save();
      return { data: null, error: null, count: n };
    }
    if (this.op === 'delete') {
      db[this.n] = t.filter(r => !pass(r));
      save();
      return { data: null, error: null };
    }
    return { data: null, error: null };
  }
}

/* ----------------------------------------------------------------- RPC ต่าง ๆ */
function quotaStatus() {
  // ?demo=1&nofleet=1 -> จำลองพนักงานไม่มี Fleet card (เห็นเมนูเบิกค่าเดินทาง)
  if (new URLSearchParams(location.search).get('nofleet') === '1') return { ok: true, state: 'no_quota' };
  const q = db._quota;
  const used = db.fuel_records
    .filter(f => (f.filled_at || '').slice(0, 7) === MONTH.slice(0, 7))
    .reduce((a, f) => a + (+f.liters || 0), q.used);
  const pct = q.quota ? used / q.quota : 0;
  return {
    ok: true, month: MONTH, unit: q.unit, quota: q.quota,
    used: Math.round(used * 100) / 100,
    remaining: Math.round((q.quota - used) * 100) / 100,
    used_pct: Math.round(pct * 10000) / 10000,
    state: pct >= 1 ? 'exceeded' : pct >= 0.85 ? 'near' : 'ok',
    quota_note: 'โหมด Demo — ปกติอ่านจากชีต Fleet Card - Quota คอลัมน์ Limit per month (New)',
  };
}

const RPC = {
  bind_device: () => ({ ok: true, bound: true }),
  link_profile_to_employee: () => ({ ok: true }),
  claim_pin_account: () => ({ ok: true }),
  mark_pin_changed: () => { db.profiles[0].must_change_pin = false; save(); return { ok: true }; },
  my_quota_status: () => quotaStatus(),

  // เบิกค่าเดินทางหลายทริป (sql/50) — ทริปที่ปิดแล้วและยังไม่ถูกผูกกับคำขอที่ไม่ถูกปฏิเสธ
  claimable_sessions: () => {
    const used = new Set((db.claim_sessions || []).filter(cs =>
      (db.travel_claims || []).some(c => c.id === cs.claim_id && c.status !== 'rejected')).map(cs => cs.session_id));
    return (db.work_sessions || []).filter(s => s.status !== 'active' && s.status !== 'void' && !used.has(s.id))
      .sort((a, b) => (b.start_at || '').localeCompare(a.start_at || ''))
      .map(s => ({ id: s.id, start_at: s.start_at, end_at: s.end_at, status: s.status, gps_distance_m: s.gps_distance_m || 0 }));
  },
  set_claim_trips: ({ p_claim, p_sessions }) => {
    const c = (db.travel_claims || []).find(x => x.id === p_claim);
    if (!c) return { ok: false, code: 'NOT_FOUND' };
    const avail = new Set(RPC.claimable_sessions().map(s => s.id));
    const bad = (p_sessions || []).filter(id => !avail.has(id));
    if (bad.length) return { ok: false, code: 'TRIP_ALREADY_CLAIMED', session_ids: bad };
    db.claim_sessions = (db.claim_sessions || []).filter(cs => cs.claim_id !== p_claim)
      .concat((p_sessions || []).map(id => ({ claim_id: p_claim, session_id: id })));
    c.km_distance_m = (p_sessions || []).reduce((a, id) =>
      a + ((db.work_sessions || []).find(s => s.id === id)?.gps_distance_m || 0), 0);
    save();
    return { ok: true, trips: (p_sessions || []).length, km_distance_m: c.km_distance_m };
  },
  reveal_fleet_card_pin: () => ({ ok: true, pin: '4821' }),
  my_personal_email: () => ({ eligible: true, email: db.personal_email || null }),
  remove_personal_email: () => { db.personal_email = null; save(); return { ok: true }; },
  reveal_bank_account: () => ({ ok: true, account: '0123456789' }),
  store_sync_status: () => ({ ok: true, runs: db.store_runs || [] }),
  // หน้าจ่ายเงินฝ่ายบัญชี (sql/52) — คำขอที่อนุมัติแล้ว 1 ใบ บัญชีผู้รับเงินยังไม่ตรวจ
  claims_for_accounting: () => {
    if (!db.pay_demo) { db.pay_demo = { status: 'approved', verified_at: null }; save(); }
    const p = db.pay_demo;
    return { ok: true, claims: [{
      id: 'tc-pay-1', user_id: 'u-field-1', status: p.status, emp_name: 'มานะ ภาคสนาม', emp_code: 'CMT0000001',
      emp_cc: 'CXOPS00000', decided_at: new Date(Date.now() - 36e5).toISOString(), km_distance_m: 84200, km_rate_thb: 6,
      objective_code: 'INSPECT', dest_province: 'นครปฐม', reason: 'ตรวจสาขา', items: [],
      recipient: { full_name_th: 'มานะ ภาคสนาม', bank_name: 'กสิกรไทย', last4: '6789', changes: 1,
        verified_at: p.verified_at, verified_by_name: p.verified_at ? 'สมชาย ทดสอบระบบ' : null } }] };
  },
  verify_claim_recipient: () => { db.pay_demo.verified_at = new Date().toISOString(); save(); return { ok: true }; },
  pay_travel_claim: () => {
    if (!db.pay_demo?.verified_at) return { ok: false, code: 'RECIPIENT_UNVERIFIED' };
    db.pay_demo.status = 'paid'; save(); return { ok: true };
  },
  outbound_status: () => ({ ok: true, redirect_to: 'test@example.com', counts: { sent: 0, queued: 0 } }),
  route_travel_claim: ({ p_claim }) => {
    const c = (db.travel_claims || []).find(x => x.id === p_claim);
    if (c) { c.status = 'submitted'; save(); }
    return { ok: true, approver: 'CMT0000000', has_approver: true };
  },

  // สถานะรถสำรอง — แอปใช้ตัดสินว่าจะโชว์โมดูล "วันนี้ใช้รถสำรอง" ไหม
  my_backup_status: () => {
    const today = new Date().toISOString().slice(0, 10);
    const v = db.vehicles.find(x => x.is_backup && x.active
      && x.approval_status === 'approved'
      && x.use_from <= today && x.use_to >= today);
    const pend = db.change_requests.find(x => x.backup_spec && x.status === 'pending');
    return {
      ok: true, today,
      show_module: !!v,
      vehicle: v ? { id: v.id, plate: v.plate, fuel_type: v.fuel_type,
        use_from: v.use_from, use_to: v.use_to,
        days_left: Math.round((new Date(v.use_to) - new Date(today)) / 864e5) } : null,
      pending_request: pend ? { id: pend.id, created_at: pend.created_at,
        from: pend.effective_from, to: pend.effective_to,
        plate: pend.backup_spec.plate } : null,
    };
  },

  submit_vehicle_change_request: (a) => {
    const main = db.vehicles.find(x => x.active && !x.is_backup);
    if (!main) return { ok: false, code: 'NO_PRIMARY_VEHICLE' };
    if (db.change_requests.some(x => x.vehicle_spec && x.status === 'pending'))
      return { ok: false, code: 'REQUEST_PENDING' };
    const plate = String(a.p_plate || '').toUpperCase().replace(/\s+/g, '');
    if (a.p_ownership === 'company' && !a.p_fleet_card)
      return { ok: false, code: 'COMPANY_NEEDS_FLEET_CARD' };

    const warn = a.p_fuel_type !== main.fuel_type
      ? 'เปลี่ยนชนิดน้ำมันจาก ' + main.fuel_type + ' เป็น ' + a.p_fuel_type
        + ' — Fleet card ใบเดิมใช้กับรถคันใหม่ไม่ได้ ต้องให้บัญชีออกบัตรใบใหม่'
      : null;

    const id = 'cr-' + Date.now();
    db.change_requests.unshift({
      id, user_id: USER_ID, type: 'plate', vehicle_id: main.id,
      field_label: 'เปลี่ยนรถประจำ',
      old_value: main.plate, new_value: plate,
      reason: a.p_reason + (warn ? '\n[ระบบ] ' + warn : ''),
      status: 'pending', approver_employee_code: '80009123',
      created_at: new Date().toISOString(),
      vehicle_spec: {
        ownership: a.p_ownership, plate, province_id: a.p_province_id,
        brand_id: a.p_brand_id, model_id: a.p_model_id,
        fuel_type: a.p_fuel_type, fleet_card_no: a.p_fleet_card || null,
        old_plate: main.plate, old_fuel: main.fuel_type,
      },
    });
    save();
    return { ok: true, request_id: id, has_supervisor: true, fuel_warning: warn };
  },

  submit_backup_vehicle_request: (a) => {
    const today = new Date().toISOString().slice(0, 10);
    const main = db.vehicles.find(x => x.active && !x.is_backup);
    if (!main) return { ok: false, code: 'NO_PRIMARY_VEHICLE' };
    const plate = String(a.p_plate || '').toUpperCase().replace(/\s+/g, '');
    if (plate === main.plate) return { ok: false, code: 'SAME_AS_PRIMARY' };
    if (db.vehicles.some(x => x.is_backup && x.active
        && x.approval_status === 'approved' && x.use_to >= today))
      return { ok: false, code: 'ALREADY_HAS_BACKUP' };
    if (db.change_requests.some(x => x.backup_spec && x.status === 'pending'))
      return { ok: false, code: 'REQUEST_PENDING' };
    const days = Math.round((new Date(a.p_to) - new Date(a.p_from)) / 864e5) + 1;
    if (days > 30) return { ok: false, code: 'RANGE_TOO_LONG', max_days: 30 };

    const fuelWarn = a.p_fuel_type !== main.fuel_type
      ? 'ชนิดน้ำมันต่างจากรถประจำ (' + main.fuel_type + ' -> ' + a.p_fuel_type
        + ') ใช้ Fleet card ใบเดิมเติมไม่ได้ ต้องสำรองจ่ายแล้วเบิกคืน'
        + ' หรือให้บัญชีจัดบัตรให้'
      : null;

    const id = 'cr-' + Date.now();
    db.change_requests.unshift({
      id, user_id: USER_ID, type: 'vehicle_replace', vehicle_id: main.id,
      field_label: 'ขอใช้รถสำรองชั่วคราว',
      old_value: main.plate,
      new_value: plate + ' (' + a.p_from + ' ถึง ' + a.p_to + ')',
      reason: a.p_reason + (fuelWarn ? '\n[ระบบ] ' + fuelWarn : ''),
      effective_from: a.p_from, effective_to: a.p_to,
      status: 'pending', approver_employee_code: '80009123',
      created_at: new Date().toISOString(),
      backup_spec: {
        ownership: a.p_ownership || 'personal', plate,
        province_id: a.p_province_id, brand_id: a.p_brand_id,
        model_id: a.p_model_id, fuel_type: a.p_fuel_type,
        fleet_card_no: a.p_fleet_card || null,
        primary_plate: main.plate, primary_fuel: main.fuel_type,
      },
    });
    save();
    return { ok: true, request_id: id, has_supervisor: true, days,
             fuel_warning: fuelWarn };
  },

  my_bootstrap: () => {
    const p = db.profiles[0];
    const act = db.work_sessions.find(s => s.status === 'active' && s.user_id === p.id) || null;
    return {
      ok: true, profile: clone(p), vehicles: clone(db.vehicles),
      quota: quotaStatus(), has_consent: db.consents.length > 0,
      unread_alerts: db.alerts.filter(a => a.to_user === p.id && !a.read_at).length,
      pending_approvals: db.change_requests.filter(
        r => r.status === 'pending' && r.approver_employee_code === p.employee_code).length,
      active_session: act ? clone(act) : null,
    };
  },

  nearest_stores: (a) => db.stores
    .filter(s => s.lat && s.lng && s.active)
    .map(s => ({ ...s, distance_km: Math.round(hav(a.p_lat, a.p_lng, s.lat, s.lng) / 10) / 100 }))
    .filter(s => s.distance_km <= (a.p_max_km ?? 30))
    .sort((x, y) => x.distance_km - y.distance_km)
    .slice(0, a.p_limit || 8),

  submit_change_request: (a) => {
    const p = db.profiles[0];
    db.change_requests.unshift({
      id: 'cr-' + Date.now(), user_id: p.id,
      approver_employee_code: p.supervisor_employee_code,
      type: a.p_type, field_label: a.p_field,
      old_value: a.p_old, new_value: a.p_new || null, reason: a.p_reason,
      reason_code: a.p_reason_code || null, vehicle_id: a.p_vehicle || null,
      effective_from: a.p_from || null, effective_to: a.p_to || null,
      status: 'pending', created_at: new Date().toISOString(),
    });
    save();
    return { ok: true, has_supervisor: !!p.supervisor_employee_code };
  },

  decide_change_request: (a) => {
    const r = db.change_requests.find(x => x.id === a.p_request);
    if (!r) return { ok: false, code: 'NOT_FOUND' };
    r.status = a.p_approve ? 'approved' : 'rejected';
    r.decision_note = a.p_note || null;
    r.decided_at = new Date().toISOString();
    let acct = null;
    if (a.p_approve && r.type === 'fleet_card') {
      r.fulfillment_status = 'pending_issue';
      acct = 'suteetida.in@cjmart.co.th';
      // ในระบบจริงงานนี้เข้าคิว outbound_tasks แล้วมีตัวส่งอีเมลไปหาบัญชี
      setTimeout(() => { r.fulfillment_status = 'issued'; r.new_value = '7098' + String(Date.now()).slice(-6); save(); }, 4000);
    } else if (a.p_approve && r.vehicle_spec) {
      // เปลี่ยนรถประจำ = ทับคันเดิม ไม่สร้างใหม่
      const v = db.vehicles.find(x => x.id === r.vehicle_id);
      const sp = r.vehicle_spec;
      if (v) {
        v.ownership = sp.ownership;
        v.plate = sp.plate;
        v.province_id = sp.province_id;
        v.province_name = (db.provinces.find(x => x.id === sp.province_id) || {}).name_th || '';
        v.brand_id = sp.brand_id;
        v.brand_name = (db.vehicle_brands.find(x => x.id === sp.brand_id) || {}).name || '';
        v.model_id = sp.model_id;
        v.model_name = (db.vehicle_models.find(x => x.id === sp.model_id) || {}).name || '';
        v.fuel_type = sp.fuel_type;
        v.fuel_name = (db.fuel_types.find(x => x.code === sp.fuel_type) || {}).name_th || sp.fuel_type;
        v.fleet_card_no = sp.fleet_card_no;
      }
    } else if (a.p_approve && r.backup_spec) {
      // ปิดรถสำรองเก่าก่อน แล้วสร้างคันใหม่ตามสเปคในคำขอ (มีได้ทีละคัน)
      db.vehicles.forEach(x => { if (x.is_backup) x.active = false; });
      const sp = r.backup_spec;
      const br = (db.vehicle_brands.find(x => x.id === sp.brand_id) || {}).name || '';
      const md = (db.vehicle_models.find(x => x.id === sp.model_id) || {}).name || '';
      const pv = (db.provinces.find(x => x.id === sp.province_id) || {}).name_th || '';
      const ft = (db.fuel_types.find(x => x.code === sp.fuel_type) || {}).name_th || sp.fuel_type;
      db.vehicles.push({
        id: 'v-bk-' + Date.now(), user_id: USER_ID, ownership: sp.ownership,
        plate: sp.plate, province_id: sp.province_id, province_name: pv,
        brand_id: sp.brand_id, brand_name: br,
        model_id: sp.model_id, model_name: md,
        fuel_type: sp.fuel_type, fuel_name: ft,
        fleet_card_no: sp.fleet_card_no, is_primary: false, is_backup: true,
        approval_status: 'approved', active: true,
        use_from: r.effective_from, use_to: r.effective_to,
      });
    } else if (a.p_approve) {
      const v = db.vehicles.find(x => x.id === r.vehicle_id);
      if (v && r.type === 'plate') v.plate = r.new_value;
      if (v && r.type === 'backup_extend') v.use_to = r.effective_to || r.new_value;
      if (r.type === 'quota') db._quota.quota = parseFloat(r.new_value) || db._quota.quota;
    }
    db.alerts.unshift({ id: 'a-' + Date.now(), to_user: r.user_id, kind: 'change_decided',
      severity: a.p_approve ? 'info' : 'warn',
      title: (a.p_approve ? 'อนุมัติแล้ว: ' : 'ไม่อนุมัติ: ') + r.field_label,
      body: a.p_approve ? (acct ? 'ส่งเรื่องให้บัญชีออกบัตรใบใหม่แล้ว' : 'ระบบอัปเดตข้อมูลให้เรียบร้อย')
                        : (a.p_note || ''), created_at: new Date().toISOString(), read_at: null });
    save();
    return { ok: true, sent_to_accounting: acct };
  },

  confirm_fleet_card_collected: (a) => {
    const r = db.change_requests.find(x => x.id === a.p_request);
    if (!r || r.fulfillment_status !== 'issued') return { ok: false, code: 'NOT_READY' };
    r.fulfillment_status = 'collected';
    const v = db.vehicles.find(x => x.id === r.vehicle_id) || db.vehicles[0];
    if (v && r.new_value) v.fleet_card_no = r.new_value;
    save();
    return { ok: true, new_card: r.new_value };
  },

  close_my_active_session: () => {
    const s = (db.work_sessions || []).find(x => x.status === 'active');
    if (!s) return { ok: false, code: 'NO_ACTIVE' };
    s.status = 'ended'; s.end_at = new Date().toISOString(); save();
    return { ok: true, session_id: s.id };
  },

  admin_check_employee: (a) => {
    const code = String(a.p_employee_code || '').toUpperCase();
    if (!/^([0-9]{8}|[A-Z]{3}[0-9]{7})$/.test(code)) return { ok: false, code: 'NOT_IN_HR_LIST' };
    return { ok: true, employee_code: code,
      full_name: 'พนักงานตัวอย่าง (Demo) ' + code.slice(-3),
      cost_center_code: 'CXOPS00000', onfield: 'Y', email: null,
      supervisor_employee_code: '80009123',
      has_account: false, device_bound: false, has_active_pin: false };
  },

  admin_bulk_set_active: (a) => {
    const codes = [...new Set((a.p_codes || []).map(
      c => String(c).toUpperCase().replace(/[^A-Z0-9]/g, '')).filter(Boolean))];
    const active = a.p_active === true;
    const not_found = [];
    let affected = 0;
    for (const code of codes) {
      // ในเดโมถือว่ารหัสที่ลงท้าย 3 ตัวเป็นเลขคู่ = มีบัญชีจริง ที่เหลือ = ไม่พบ
      const last = parseInt(code.slice(-1), 10);
      if (Number.isNaN(last) || last % 2 === 1) { not_found.push(code); continue; }
      affected++;
    }
    return { ok: true, affected, not_found, skipped_self: 0,
      last_admin_blocked: 0, total_input: codes.length };
  },

  // ---- Dashboard รายงาน (โหมด Demo — สร้างข้อมูลจำลองตามช่วงวันที่) ----
  admin_dashboard: (a) => {
    const D = dashDays(a.p_from, a.p_to);
    const by_day = D.map((d, i) => ({ d, sessions: 2 + (i % 3),
      gps_km: Math.round((38 + (i * 13) % 55) * 10) / 10, stops: 3 + (i % 4) }));
    const sessions = by_day.reduce((s, x) => s + x.sessions, 0);
    const gps = Math.round(by_day.reduce((s, x) => s + x.gps_km, 0) * 10) / 10;
    const stops = by_day.reduce((s, x) => s + x.stops, 0);
    return { ok: true, from: a.p_from, to: a.p_to,
      kpi: { sessions, employees: 5, gps_km: gps, stops,
        hours: Math.round(sessions * 6.2 * 10) / 10, fuel_thb: sessions * 250,
        fuel_liters: Math.round(sessions * 8.7 * 100) / 100,
        open_now: 1, auto_closed: 1, mock: 0, odo_gap: 1 },
      by_day,
      by_cost_center: [
        { code: 'CXLCT00000', name: 'ปฏิบัติการภาคสนาม', sessions: Math.round(sessions * 0.5), employees: 3, gps_km: Math.round(gps * 0.5 * 10) / 10 },
        { code: 'CXBSA00000', name: 'BSA', sessions: Math.round(sessions * 0.3), employees: 1, gps_km: Math.round(gps * 0.3 * 10) / 10 },
        { code: 'CXOPS00000', name: 'ปฏิบัติการทั่วไป', sessions: Math.round(sessions * 0.2), employees: 1, gps_km: Math.round(gps * 0.2 * 10) / 10 },
      ],
      by_job: [
        { code: 'AUDIT', name: 'ตรวจสาขา', n: Math.round(stops * 0.45) },
        { code: 'DELIVER', name: 'จัดส่ง/รับของ', n: Math.round(stops * 0.3) },
        { code: 'MEET', name: 'ประชุม/พบลูกค้า', n: Math.round(stops * 0.15) },
        { code: 'OTHER', name: 'อื่นๆ', n: Math.round(stops * 0.1) },
      ],
      requests_by_status: { pending: 2, approved: 3, rejected: 1 } };
  },
  admin_report_sessions: (a) => {
    const D = dashDays(a.p_from, a.p_to);
    const emps = dashEmps();
    const rows = [];
    D.forEach((d, i) => emps.slice(0, 2 + (i % 2)).forEach((e, j) => {
      const gps = Math.round((30 + (i * 7 + j * 11) % 60) * 100) / 100;
      const odo = Math.round(gps * (1 + ((i + j) % 5 === 0 ? 0.22 : 0.03)));
      rows.push({ work_date: d, employee_code: e.code, full_name: e.name,
        cost_center_code: e.cc, cost_center_name: e.ccn,
        start_at: d + 'T08:' + p2((10 + j * 7) % 60) + ':00+07:00',
        end_at: d + 'T17:' + p2((5 + j * 9) % 60) + ':00+07:00',
        status: 'ended', hours: Math.round((8 + j) * 100) / 100,
        plate: e.plate, is_backup: false, gps_km: gps, odo_km: odo,
        gap_pct: gps > 1 ? Math.round(Math.abs(odo - gps) / gps * 100) : null,
        stop_count: 2 + (j % 3),
        job_types: ['ตรวจสาขา', 'จัดส่ง/รับของ'][j % 2],
        places: ['CJ กระทุ่มล้ม 19 → CJ พุทธมณฑล', 'TD บางแค → TD อ้อมน้อย'][j % 2],
        fuel_thb: 200 + j * 50, liters: 7 + j,
        auto_closed: (i + j) % 9 === 0, mock: false });
    }));
    return { ok: true, from: a.p_from, to: a.p_to, rows };
  },
  admin_report_stops: (a) => {
    const D = dashDays(a.p_from, a.p_to);
    const emps = dashEmps();
    const jobs = ['ตรวจสาขา', 'จัดส่ง/รับของ', 'ประชุม/พบลูกค้า', '(ยังไม่ระบุ)'];
    const places = ['CJ กระทุ่มล้ม 19', 'CJ พุทธมณฑล สาย 4', 'TD บางแค', 'TD อ้อมน้อย'];
    const rows = [];
    D.forEach((d, i) => emps.slice(0, 2).forEach((e, j) => {
      const cnt = 2 + (j % 2);
      for (let s = 0; s < cnt; s++) {
        const off = (i + j + s) % 11 === 0;
        rows.push({ work_date: d, employee_code: e.code, full_name: e.name,
          cost_center_code: e.cc, cost_center_name: e.ccn, seq: s + 1,
          job_type: off ? '(ยังไม่ระบุ)' : jobs[(i + s) % 3],
          place: places[(i + s + j) % places.length],
          store_code: 'CJX0012' + ((i + s) % 9),
          arrive_at: d + 'T' + p2(9 + s * 2) + ':00:00+07:00',
          depart_at: d + 'T' + p2(9 + s * 2) + ':40:00+07:00',
          dwell_minutes: off ? 45 : 25 + s * 5,
          source: off ? 'auto_dwell' : 'manual', off_route: off,
          note: off ? '' : 'ปฏิบัติงานตามแผน',
          lat: 13.72 + s * 0.01, lng: 100.5 + j * 0.01 });
      }
    }));
    return { ok: true, from: a.p_from, to: a.p_to, rows };
  },
  session_detail: (a) => ({
    ok: true,
    session: { id: a.p_session_id || 'demo', start_at: MONTH.slice(0,8)+'24T08:10:00+07:00',
      end_at: MONTH.slice(0,8)+'24T17:05:00+07:00', gps_distance_m: 21100,
      odo_start: 45120, odo_start_ai: 45120, odo_end: 45162, odo_end_ai: 45160,
      auto_closed: false, note: null },
    owner: { employee_code: '80011786', full_name: 'สมชาย ทดสอบระบบ' },
    stops: [], points: [], fuels: [],
    odo_media: [
      { kind: 'odo_start', path: 'demo/odo_start.jpg', ai: { odometer_km: 45120 } },
      { kind: 'odo_end', path: 'demo/odo_end.jpg', ai: { odometer_km: 45160 } },
    ],
  }),

  admin_report_vehicles: () => {
    const emps = dashEmps();
    const rows = [];
    emps.forEach((e, i) => {
      rows.push({ employee_code: e.code, full_name: e.name, cost_center_code: e.cc,
        cost_center_name: e.ccn, kind: 'รถหลัก', ownership: 'รถบริษัท', plate: e.plate,
        province: 'กรุงเทพมหานคร', brand: ['Honda', 'Toyota', 'Isuzu'][i % 3],
        model: ['City', 'Yaris', 'D-Max'][i % 3], fuel: 'แก๊สโซฮอล์ 91',
        fleet_card_no: '70180012345' + i, use_from: null, use_to: null,
        approval_status: 'อนุมัติแล้ว' });
      if (i === 0) rows.push({ employee_code: e.code, full_name: e.name, cost_center_code: e.cc,
        cost_center_name: e.ccn, kind: 'รถสำรอง', ownership: 'รถส่วนตัว', plate: '5ขค1234',
        province: 'กรุงเทพมหานคร', brand: 'อื่นๆ', model: 'MG ZS (พิมพ์เอง)', fuel: 'EV (รถไฟฟ้า)',
        fleet_card_no: null, use_from: '2026-08-20', use_to: '2026-09-05',
        approval_status: 'อนุมัติแล้ว' });
    });
    return { ok: true, rows };
  },

  admin_report_requests: (a) => {
    const base = (db.change_requests || []).map(r => ({
      created_at: r.created_at || (MONTH.slice(0, 8) + '10T09:00:00+07:00'),
      employee_code: '80011786', full_name: 'สมชาย ทดสอบระบบ',
      cost_center_code: 'CXLCT00000', cost_center_name: 'ปฏิบัติการภาคสนาม',
      req_type: r.req_type || 'fleet_card', field_label: r.field_label || 'Fleet card',
      old_value: r.old_value || '', new_value: r.new_value || '',
      reason: r.reason || '', status: r.status || 'pending',
      approver: r.approver_employee_code || '80009123', approver_name: 'หัวหน้า ทดสอบ',
      decided_at: r.decided_at || null, decision_note: r.decision_note || null,
      effective_from: r.effective_from || null, effective_to: r.effective_to || null,
    }));
    const extra = [
      { created_at: MONTH.slice(0, 8) + '05T10:20:00+07:00', employee_code: '80022501',
        full_name: 'มานี ใจดี', cost_center_code: 'CXBSA00000', cost_center_name: 'BSA',
        req_type: 'plate', field_label: 'ทะเบียนรถ', old_value: '1กก1234',
        new_value: '2ขข5678', reason: 'เปลี่ยนรถใหม่', status: 'approved',
        approver: '80009123', approver_name: 'หัวหน้า ทดสอบ',
        decided_at: MONTH.slice(0, 8) + '06T08:00:00+07:00', decision_note: 'อนุมัติ' },
      { created_at: MONTH.slice(0, 8) + '07T14:00:00+07:00', employee_code: '80022502',
        full_name: 'ปิติ รักงาน', cost_center_code: 'CXOPS00000', cost_center_name: 'ปฏิบัติการทั่วไป',
        req_type: 'quota', field_label: 'โควตาน้ำมัน', old_value: '3000',
        new_value: '4000', reason: 'พื้นที่รับผิดชอบเพิ่ม', status: 'rejected',
        approver: '80009123', approver_name: 'หัวหน้า ทดสอบ',
        decided_at: MONTH.slice(0, 8) + '08T09:00:00+07:00', decision_note: 'รออนุมัติจากบัญชีก่อน' },
    ];
    let rows = base.concat(extra);
    if (a.p_status) rows = rows.filter(r => r.status === a.p_status);
    return { ok: true, from: a.p_from, to: a.p_to, rows };
  },
};

const p2 = n => String(n).padStart(2, '0');
// สร้างรายการวันในช่วง (ไม่เกิน 45 วันในโหมด Demo)
function dashDays(from, to) {
  const out = [];
  const s = new Date((from || MONTH) + 'T00:00:00');
  const e = new Date((to || MONTH) + 'T00:00:00');
  for (let d = new Date(s); d <= e && out.length < 45; d.setDate(d.getDate() + 1))
    out.push(d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0')
      + '-' + String(d.getDate()).padStart(2, '0'));
  return out.length ? out : [MONTH.slice(0, 10)];
}
function dashEmps() {
  return [
    { code: '80011786', name: 'สมชาย ทดสอบระบบ', cc: 'CXLCT00000', ccn: 'ปฏิบัติการภาคสนาม', plate: '1กก1234' },
    { code: '80022501', name: 'มานี ใจดี', cc: 'CXBSA00000', ccn: 'BSA', plate: '2ขข5678' },
    { code: '80022502', name: 'ปิติ รักงาน', cc: 'CXOPS00000', ccn: 'ปฏิบัติการทั่วไป', plate: '3คค9012' },
  ];
}

/* -------------------------------------------------------- ตัวเลียนแบบ client */
export function createDemoClient() {
  load();
  let session = null;
  try { session = JSON.parse(localStorage.getItem(SESS_KEY)); } catch {}

  const mkSession = () => ({
    access_token: 'demo', user: { id: USER_ID, email: db.profiles[0].email } });
  const setSession = (s) => {
    session = s;
    if (s) localStorage.setItem(SESS_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESS_KEY);
  };

  return {
    auth: {
      async getSession() { await wait(80); return { data: { session }, error: null }; },
      // เข้าระบบทางเดียว: รหัสพนักงาน + PIN (เลิกอีเมล OTP แล้ว)
      async signInWithPassword({ password }) {
        await wait(400);
        if (!/^[0-9]{6}$/.test(String(password || '')))
          return { data: null, error: { message: 'invalid credentials' } };
        setSession(mkSession()); return { data: { session }, error: null };
      },
      async updateUser() { await wait(300); return { data: {}, error: null }; },
      async signOut() { setSession(null); return { error: null }; },
      onAuthStateChange() { return { data: { subscription: { unsubscribe() {} } } }; },
    },
    from: (t) => new Q(t),
    async rpc(name, args) {
      await wait(120 + Math.random() * 140);
      const fn = RPC[name];
      if (!fn) { console.warn('demo: ไม่มี rpc', name); return { data: null, error: { message: 'rpc ' + name + ' ไม่มีในโหมด Demo' } }; }
      try { return { data: fn(args || {}), error: null }; }
      catch (e) { return { data: null, error: { message: e.message } }; }
    },
    storage: {
      from: () => ({
        async upload() { await wait(350); return { data: { path: 'demo' }, error: null }; },
        getPublicUrl: (p) => ({ data: { publicUrl: p } }),
        async createSignedUrl() { return { data: null, error: { message: 'demo: no storage' } }; },
      }),
    },
    functions: {
      async invoke(name, opts) {
        await wait(1100);                          // ให้เห็นสถานะ "กำลังให้ AI อ่าน…"
        const kind = opts?.body?.kind;
        if (name === 'read-image' && SIM.blurry) {
          // ok:true แต่ไม่มีค่าตัวเลข = ฝั่งแอปถือว่า "ภาพไม่ชัด" ต้องถ่ายใหม่
          return { data: { ok: true, data: { warning: 'ภาพไม่ชัด (จำลองในโหมด Demo)' } },
                   error: null };
        }
        if (name === 'read-image' && kind === 'odometer') {
          const base = SIM.odoBase + Math.round(SIM.tripM / 1000);
          return { data: { ok: true, data: { odometer_km: base, confidence: 'high',
            warning: 'โหมด Demo — ค่านี้จำลองจากระยะที่วิ่งจริงในเดโม ไม่ได้อ่านจากรูป' } }, error: null };
        }
        if (name === 'read-image' && kind === 'fuel_slip') {
          const l = Math.round((18 + Math.random() * 22) * 100) / 100;
          const p = 31.24;
          return { data: { ok: true, data: { liters: l, price_per_liter: p,
            amount_thb: Math.round(l * p * 100) / 100, station: 'PT สาขาพุทธมณฑล สาย 4',
            warning: 'โหมด Demo — ตัวเลขนี้สุ่มขึ้นมา ไม่ได้อ่านจากรูปจริง' } }, error: null };
        }
        // ลืม PIN — โหมด Demo: OTP คือ 246810 เสมอ
        if (name === 'sync-stores') {
          db.store_runs = [{ chain: 'CJX', source: 'bigquery', started_at: new Date().toISOString(), ok: true,
            rows_in: 264, rows_upsert: 264, rows_closed: 0 }, ...(db.store_runs || [])].slice(0, 6); save();
          return { data: { ok: true, by: 'admin', results: [{ ok: true, chain: 'CJX', rows_in: 264, deactivated: 0 }] }, error: null };
        }
        if (name === 'pin-otp') {
          const b = opts?.body || {};
          if (b.action === 'request') return { data: { ok: true, channel: 'email', masked: 'so••••@cjmart.co.th', ttl_min: 10 }, error: null };
          if (b.action === 'bind_request') { db._pe_pending = b.email; save(); return { data: { ok: true, ttl_min: 10 }, error: null }; }
          if (b.action === 'bind_verify') {
            if (b.otp !== '246810') return { data: { ok: false, code: 'WRONG_OTP', left: 4 }, error: null };
            db.personal_email = db._pe_pending; save(); return { data: { ok: true, email: db.personal_email }, error: null };
          }
          if (b.action === 'verify') return { data: b.otp === '246810' ? { ok: true } : { ok: false, code: 'WRONG_OTP', left: 4 }, error: null };
        }
        if (name === 'issue-pin') {
          const pin = String(Math.floor(100000 + Math.random() * 900000));
          const code = String(opts?.body?.employee_code || '').toUpperCase();
          return { data: { ok: true, pin, expires_in_days: 7,
            employee_code: code,
            full_name: 'พนักงานตัวอย่าง (Demo) ' + code.slice(-3) }, error: null };
        }
        return { data: null, error: { message: name + ' ไม่มีในโหมด Demo' } };
      },
    },
  };
}

/* ==================================================================== */
/*  GPS จำลอง — รถวิ่งวนกรุงเทพฯ ฝั่งตะวันตก                             */
/* ==================================================================== */
const ROUTE = [
  [13.735329, 100.323119], [13.737164, 100.364122], [13.730000, 100.400000],
  [13.722000, 100.440000], [13.728000, 100.480000], [13.745000, 100.510000],
  [13.760000, 100.523000], [13.752000, 100.556000], [13.726000, 100.548000],
  [13.705000, 100.505000], [13.700000, 100.455000], [13.711479, 100.400000],
  [13.720000, 100.355000],
];

const SIM = {
  lat: ROUTE[0][0], lng: ROUTE[0][1], leg: 0, t: 0,
  moving: false, timer: null, watchers: new Map(), nextId: 1,
  stepM: 80, tickMs: 2000, tripM: 0, odoBase: 128612,
  blurry: false,   // จำลองรูปที่ AI อ่านไม่ออก เพื่อทดสอบเงื่อนไข "ภาพไม่ชัด"
};

function simPos() {
  return {
    coords: {
      latitude: SIM.lat, longitude: SIM.lng,
      accuracy: SIM.moving ? 9 : 6,
      speed: SIM.moving ? SIM.stepM / (SIM.tickMs / 1000) : 0,
      heading: null, altitude: 12, altitudeAccuracy: 5,
    },
    timestamp: Date.now(),
  };
}

function advance() {
  if (!SIM.moving) return;
  const a = ROUTE[SIM.leg], b = ROUTE[(SIM.leg + 1) % ROUTE.length];
  const legM = hav(a[0], a[1], b[0], b[1]);
  SIM.t += SIM.stepM / legM;
  if (SIM.t >= 1) { SIM.t = 0; SIM.leg = (SIM.leg + 1) % ROUTE.length; }
  const c = ROUTE[SIM.leg], d = ROUTE[(SIM.leg + 1) % ROUTE.length];
  // สั่นเล็กน้อยให้เหมือนสัญญาณจริง (~5 เมตร)
  const j = () => (Math.random() - 0.5) * 0.00009;
  SIM.lat = c[0] + (d[0] - c[0]) * SIM.t + j();
  SIM.lng = c[1] + (d[1] - c[1]) * SIM.t + j();
  SIM.tripM += SIM.stepM;
}

function tick() {
  advance();
  const p = simPos();
  SIM.watchers.forEach(cb => { try { cb(p); } catch (e) { console.warn(e); } });
  paintBar();
}

function installSimGps() {
  const fake = {
    getCurrentPosition(ok) { setTimeout(() => ok(simPos()), 250); },
    watchPosition(ok) {
      const id = SIM.nextId++;
      SIM.watchers.set(id, ok);
      setTimeout(() => ok(simPos()), 200);
      if (!SIM.timer) SIM.timer = setInterval(tick, SIM.tickMs);
      return id;
    },
    clearWatch(id) { SIM.watchers.delete(id); },
  };
  // navigator.geolocation เป็น getter อย่างเดียว กำหนดค่าทับตรง ๆ ไม่ได้
  // ต้องใช้ defineProperty (ใช้ได้เฉพาะโหมด Demo — ของจริงไม่แตะ)
  Object.defineProperty(navigator, 'geolocation', {
    value: fake, configurable: true, writable: true });

  // Wake Lock ไม่มีในเดสก์ท็อปบางตัว — กันไม่ให้แอป error
  if (!('wakeLock' in navigator)) {
    Object.defineProperty(navigator, 'wakeLock', {
      value: { request: async () => ({ release() {}, addEventListener() {} }) },
      configurable: true, writable: true });
  }
}

/* ------------------------------------------------------------ แถบควบคุม Demo */
let bar = null;
function paintBar() {
  if (!bar) return;
  const st = bar.querySelector('.d-st');
  if (st) st.textContent = SIM.moving
    ? '🚗 กำลังวิ่ง · ' + (SIM.tripM / 1000).toFixed(1) + ' กม.'
    : '⏸ จอดอยู่ (นับเวลาแวะ)';
  const b = bar.querySelector('.d-go');
  if (b) b.textContent = SIM.moving ? '⏸ จอดแวะ' : '▶ ออกรถ';
}

function buildBar(CFG) {
  bar = document.createElement('div');
  bar.id = 'demobar';
  // เริ่มแบบย่อไว้ก่อน ไม่งั้นบนจอมือถือมันทับปุ่ม "เริ่มปฏิบัติงาน"
  bar.className = 'min';
  bar.innerHTML = `
    <style>
      #demobar{position:fixed;right:8px;bottom:calc(78px + env(safe-area-inset-bottom,0px));
        z-index:95;font-family:"IBM Plex Sans Thai",sans-serif;font-size:12px;
        background:#14181C;color:#fff;border-radius:12px;box-shadow:0 6px 22px rgba(0,0,0,.34);
        max-width:230px;overflow:hidden}
      #demobar .d-hd{display:flex;align-items:center;gap:6px;padding:8px 10px;cursor:pointer;
        background:#FFD400;color:#14181C;font-weight:700}
      #demobar .d-bd{padding:9px 10px;display:flex;flex-direction:column;gap:7px}
      #demobar.min .d-bd{display:none}
      #demobar button{background:#2A313A;color:#fff;border:0;border-radius:8px;padding:8px;
        font:inherit;font-size:12px;cursor:pointer;text-align:left}
      #demobar button.p{background:#00A651;font-weight:700}
      #demobar .d-st{opacity:.85;font-size:11px}
      #demobar .d-nt{opacity:.7;font-size:10.5px;line-height:1.45}
    </style>
    <div class="d-hd"><span>🧪</span><span style="flex:1">โหมด Demo</span><span class="d-cv">▸</span></div>
    <div class="d-bd">
      <div class="d-st"></div>
      <button class="d-go p">▶ ออกรถ</button>
      <div class="d-nt">รหัสพนักงาน 80011786 · PIN ใส่ตัวเลขอะไรก็ได้ 6 หลัก ·
        <b>โหมดทดลองย่อเวลา "จุดที่แวะ" เหลือ ${CFG.dwellMinutes} นาที
        (ของจริงคือ ${DEMO_REAL_DWELL} นาที)</b> · ข้อมูลอยู่ในเครื่องนี้เท่านั้น</div>
      <button class="d-bl">📷 จำลองรูปไม่ชัด: ปิด</button>
      <button class="d-bv">🚗 รถสำรอง: หมดกำหนด</button>
      <button class="d-rs">♻ ล้างข้อมูลเดโม แล้วเริ่มใหม่</button>
      <button class="d-ex">⏏ ออกจากโหมด Demo</button>
    </div>`;
  document.body.append(bar);
  const hd = bar.querySelector('.d-hd');
  hd.onclick = () => {
    bar.classList.toggle('min');
    bar.querySelector('.d-cv').textContent = bar.classList.contains('min') ? '▸' : '▾';
  };
  bar.querySelector('.d-go').onclick = () => {
    SIM.moving = !SIM.moving;
    if (SIM.moving && !SIM.timer) SIM.timer = setInterval(tick, SIM.tickMs);
    paintBar();
  };
  // สลับสถานะรถสำรองให้รีวิวได้ทั้ง 2 แบบ (ใช้ได้ / หมดกำหนด)
  bar.querySelector('.d-bv').onclick = (e) => {
    const v = db.vehicles.find(x => x.is_backup);
    if (!v) return;
    const now = Date.now();
    const usable = !(v.active && v.use_to >= new Date().toISOString().slice(0, 10));
    if (usable) {
      v.active = true;
      v.use_from = new Date(now - 2 * 864e5).toISOString().slice(0, 10);
      v.use_to   = new Date(now + 4 * 864e5).toISOString().slice(0, 10);
    } else {
      v.active = false;
      v.use_from = new Date(now - 12 * 864e5).toISOString().slice(0, 10);
      v.use_to   = new Date(now - 5 * 864e5).toISOString().slice(0, 10);
    }
    save();
    e.target.textContent = '🚗 รถสำรอง: ' + (usable ? 'ใช้ได้' : 'หมดกำหนด');
    e.target.style.background = usable ? '#00A651' : '#2A313A';
    location.reload();
  };
  bar.querySelector('.d-bl').onclick = (e) => {
    SIM.blurry = !SIM.blurry;
    e.target.textContent = '📷 จำลองรูปไม่ชัด: ' + (SIM.blurry ? 'เปิด' : 'ปิด');
    e.target.style.background = SIM.blurry ? '#C00510' : '#2A313A';
  };
  bar.querySelector('.d-rs').onclick = () => {
    if (!confirm('ล้างข้อมูลเดโมทั้งหมด (ทริป คำขอ แจ้งเตือน) แล้วเริ่มใหม่?')) return;
    ['tl.demo.db', 'tl.demo.session', 'tl.trip', 'tl.lastTrip', 'tl.master',
     'tl.bootstrap', 'tl.vehicleId', 'tl.useBackup', 'tl.device'].forEach(k => localStorage.removeItem(k));
    location.reload();
  };
  bar.querySelector('.d-ex').onclick = () => {
    localStorage.removeItem('tl.demo');
    location.reload();
  };
  paintBar();
}

/* ------------------------------------------------------------------ ทางเข้า */
/* ค่าจริงที่ใช้ตอนใช้งานจริง เก็บไว้โชว์บนแถบ Demo กันเข้าใจผิดว่าระบบ
   ตั้งไว้สั้นแค่นี้ — เคยเข้าใจผิดกันมาแล้ว 24 ส.ค. 2569 */
let DEMO_REAL_DWELL = 30;

export function installDemo(CFG) {
  DEMO_REAL_DWELL = CFG.dwellMinutes;
  // ย่อเวลาให้ทดสอบได้จริงในไม่กี่นาที ของจริงอ่านจาก CFG.dwellMinutes
  CFG.dwellMinutes = 1;
  CFG.syncEverySec = 15;
  installSimGps();
  if (document.body) buildBar(CFG);
  else window.addEventListener('DOMContentLoaded', () => buildBar(CFG));
  console.info('CJx Travel Log — โหมด Demo เปิดอยู่ ไม่มีการเชื่อมต่อ Supabase');
}
