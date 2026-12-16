const STORAGE_KEY = 'busms_demo_db_v1';
const TOKEN_PREFIX = 'busms-demo-token-';

function futureDateStr(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createInitialDb() {
  const buses = [
    { bus_id: 1, bus_number: 'MH-12-AB-1234', bus_type: 'AC Sleeper', capacity: 40, driver_name: 'Radhika Verma', amenities: ['AC', 'WiFi', 'Charging Point', 'Blanket'] },
    { bus_id: 2, bus_number: 'MH-12-CD-5678', bus_type: 'Non-AC Seater', capacity: 50, driver_name: 'Shraiyansh Chaware', amenities: ['Fan', 'Cushion Seats'] },
    { bus_id: 3, bus_number: 'MH-12-EF-9012', bus_type: 'AC Seater', capacity: 45, driver_name: 'Abhishek Yadav', amenities: ['AC', 'Charging Point'] },
    { bus_id: 4, bus_number: 'MH-12-GH-3456', bus_type: 'Luxury Volvo', capacity: 35, driver_name: 'Nandini Kanaujiya', amenities: ['AC', 'WiFi', 'Entertainment', 'Snacks'] },
    { bus_id: 5, bus_number: 'KA-01-TR-7788', bus_type: 'AC Sleeper', capacity: 42, driver_name: 'Mahesh Kumar', amenities: ['AC', 'WiFi', 'Charging Point'] },
    { bus_id: 6, bus_number: 'DL-05-BS-2201', bus_type: 'Luxury Volvo', capacity: 36, driver_name: 'Simran Kaur', amenities: ['AC', 'Blanket', 'Snacks'] },
    { bus_id: 7, bus_number: 'TN-09-CH-8899', bus_type: 'AC Seater', capacity: 44, driver_name: 'Karthik Raman', amenities: ['AC', 'Charging Point'] },
    { bus_id: 8, bus_number: 'TS-11-HY-4412', bus_type: 'Non-AC Seater', capacity: 48, driver_name: 'Sandeep Reddy', amenities: ['Fan', 'Charging Point'] },
  ];

  const routes = [
    { route_id: 1, source: 'Mumbai', destination: 'Pune', distance: 150, price_per_km: 2.0 },
    { route_id: 2, source: 'Mumbai', destination: 'Nashik', distance: 167, price_per_km: 1.8 },
    { route_id: 3, source: 'Pune', destination: 'Bangalore', distance: 838, price_per_km: 1.5 },
    { route_id: 4, source: 'Mumbai', destination: 'Goa', distance: 590, price_per_km: 1.9 },
    { route_id: 5, source: 'Delhi', destination: 'Agra', distance: 206, price_per_km: 1.7 },
    { route_id: 6, source: 'Delhi', destination: 'Jaipur', distance: 281, price_per_km: 1.6 },
    { route_id: 7, source: 'Chennai', destination: 'Bangalore', distance: 346, price_per_km: 1.75 },
    { route_id: 8, source: 'Hyderabad', destination: 'Mumbai', distance: 711, price_per_km: 1.85 },
    { route_id: 9, source: 'Pune', destination: 'Mumbai', distance: 150, price_per_km: 2.0 },
    { route_id: 10, source: 'Nashik', destination: 'Mumbai', distance: 167, price_per_km: 1.8 },
    { route_id: 11, source: 'Goa', destination: 'Mumbai', distance: 590, price_per_km: 1.9 },
    { route_id: 12, source: 'Bangalore', destination: 'Pune', distance: 838, price_per_km: 1.5 },
  ];

  const scheduleSpecs = [
    [1, 1, 1, '06:00', '09:30', 38],
    [2, 2, 1, '08:00', '11:30', 45],
    [3, 3, 1, '07:00', '10:30', 40],
    [4, 4, 2, '20:00', '08:00', 30],
    [1, 5, 2, '22:00', '10:00', 35],
    [5, 6, 1, '05:45', '09:15', 40],
    [6, 7, 1, '07:30', '12:45', 32],
    [7, 8, 1, '06:30', '12:15', 39],
    [8, 9, 2, '19:30', '08:30', 44],
    [5, 10, 2, '06:15', '09:45', 37],
    [6, 11, 2, '08:10', '11:30', 30],
    [7, 12, 3, '18:00', '06:30', 34],
  ];

  const schedules = scheduleSpecs.map(([bus_id, route_id, offset, departure_time, arrival_time, available_seats], idx) => ({
    schedule_id: idx + 1,
    bus_id,
    route_id,
    travel_date: futureDateStr(offset),
    departure_time,
    arrival_time,
    available_seats,
    status: 'active',
  }));

  return {
    nextIds: {
      user: 6,
      bus: 9,
      route: 13,
      schedule: schedules.length + 1,
      booking: 6,
      ticket: 10,
      payment: 6,
      alert: 6,
    },
    users: [
      { user_id: 1, name: 'Admin User', email: 'admin@busms.com', phone: '9000000000', password: 'pass123', role: 'admin' },
      { user_id: 2, name: 'John Traveler', email: 'john@example.com', phone: '9876543210', password: 'pass123', role: 'passenger' },
      { user_id: 3, name: 'Jane Smith', email: 'jane@example.com', phone: '9876543211', password: 'pass123', role: 'passenger' },
      { user_id: 4, name: 'Aarav Sharma', email: 'aarav.sharma@email.com', phone: '9876543212', password: 'pass123', role: 'passenger' },
      { user_id: 5, name: 'Priya Mehta', email: 'priya.mehta@email.com', phone: '9876543213', password: 'pass123', role: 'passenger' },
    ],
    buses,
    routes,
    schedules,
    bookings: [
      { booking_id: 1, passenger_id: 2, schedule_id: 1, seats_booked: 2, total_amount: 600.0, status: 'confirmed', booking_date: new Date(Date.now() - 86400000 * 2).toISOString() },
      { booking_id: 2, passenger_id: 3, schedule_id: 2, seats_booked: 1, total_amount: 300.0, status: 'confirmed', booking_date: new Date(Date.now() - 86400000).toISOString() },
      { booking_id: 3, passenger_id: 4, schedule_id: 3, seats_booked: 3, total_amount: 901.8, status: 'confirmed', booking_date: new Date(Date.now() - 43200000).toISOString() },
      { booking_id: 4, passenger_id: 2, schedule_id: 4, seats_booked: 2, total_amount: 2514.0, status: 'pending', booking_date: new Date(Date.now() - 3600000 * 4).toISOString() },
      { booking_id: 5, passenger_id: 2, schedule_id: 4, seats_booked: 1, total_amount: 1257.0, status: 'cancelled', booking_date: new Date(Date.now() - 86400000 * 3).toISOString() },
    ],
    tickets: [
      { ticket_id: 1, booking_id: 1, seat_number: 12, ticket_status: 'active' },
      { ticket_id: 2, booking_id: 1, seat_number: 13, ticket_status: 'active' },
      { ticket_id: 3, booking_id: 2, seat_number: 5, ticket_status: 'active' },
      { ticket_id: 4, booking_id: 3, seat_number: 22, ticket_status: 'active' },
      { ticket_id: 5, booking_id: 3, seat_number: 23, ticket_status: 'active' },
      { ticket_id: 6, booking_id: 3, seat_number: 24, ticket_status: 'active' },
      { ticket_id: 7, booking_id: 4, seat_number: 8, ticket_status: 'active' },
      { ticket_id: 8, booking_id: 4, seat_number: 9, ticket_status: 'active' },
      { ticket_id: 9, booking_id: 5, seat_number: 4, ticket_status: 'cancelled' },
    ],
    payments: [
      { payment_id: 1, booking_id: 1, amount: 600.0, payment_method: 'upi', payment_status: 'success', transaction_id: 'TXN20260328001', paid_at: new Date().toISOString() },
      { payment_id: 2, booking_id: 2, amount: 300.0, payment_method: 'credit_card', payment_status: 'success', transaction_id: 'TXN20260328002', paid_at: new Date().toISOString() },
      { payment_id: 3, booking_id: 3, amount: 901.8, payment_method: 'net_banking', payment_status: 'success', transaction_id: 'TXN20260328003', paid_at: new Date().toISOString() },
      { payment_id: 4, booking_id: 4, amount: 2514.0, payment_method: 'debit_card', payment_status: 'pending', transaction_id: null, paid_at: null },
      { payment_id: 5, booking_id: 5, amount: 1257.0, payment_method: 'upi', payment_status: 'refunded', transaction_id: 'TXN20260328004', paid_at: new Date().toISOString() },
    ],
    alerts: [
      { alert_id: 1, passenger_id: 2, message: 'Your booking #1 is confirmed. Departure at 06:00 tomorrow.', status: 'read', created_at: new Date(Date.now() - 86400000).toISOString() },
      { alert_id: 2, passenger_id: 3, message: 'Your booking #2 is confirmed. Departure at 08:00 tomorrow.', status: 'read', created_at: new Date(Date.now() - 43200000).toISOString() },
      { alert_id: 3, passenger_id: 4, message: 'Your booking #3 is confirmed.', status: 'unread', created_at: new Date(Date.now() - 3600000 * 6).toISOString() },
      { alert_id: 4, passenger_id: 2, message: 'Your payment for booking #4 is pending. Please complete payment.', status: 'unread', created_at: new Date(Date.now() - 3600000 * 2).toISOString() },
      { alert_id: 5, passenger_id: 2, message: 'Your booking #5 has been cancelled. Refund is being processed.', status: 'unread', created_at: new Date(Date.now() - 3600000).toISOString() },
    ],
  };
}

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const initial = createInitialDb();
  saveDb(initial);
  return initial;
}

function saveDb(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // ignore quota errors
  }
}

function makeError(status, message) {
  const err = new Error(message);
  err.response = { status, data: { error: message } };
  return err;
}

function parseBody(data) {
  if (!data) return {};
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
}

function getCurrentUser(db, config) {
  const authHeader = config.headers?.Authorization || config.headers?.authorization || '';
  const token = String(authHeader).replace(/^Bearer\s+/i, '').trim();
  if (!token.startsWith(TOKEN_PREFIX)) {
    throw makeError(401, 'Authentication required');
  }
  const userId = Number(token.slice(TOKEN_PREFIX.length));
  const user = db.users.find((u) => u.user_id === userId);
  if (!user) throw makeError(401, 'Invalid session token');
  return user;
}

function enrichSchedule(db, s) {
  const bus = db.buses.find((b) => b.bus_id === s.bus_id) || {};
  const route = db.routes.find((r) => r.route_id === s.route_id) || {};
  const bookedSeats = db.tickets
    .filter((t) => {
      if (t.ticket_status === 'cancelled') return false;
      const bk = db.bookings.find((b) => b.booking_id === t.booking_id);
      return bk && bk.schedule_id === s.schedule_id && bk.status !== 'cancelled';
    })
    .map((t) => t.seat_number);

  const basePrice = Number(((route.distance || 0) * (route.price_per_km || 0)).toFixed(2));
  return {
    ...s,
    bus_number: bus.bus_number || '',
    bus_type: bus.bus_type || '',
    capacity: bus.capacity || 40,
    driver_name: bus.driver_name || '',
    amenities: bus.amenities || [],
    source: route.source || '',
    destination: route.destination || '',
    distance: route.distance || 0,
    price_per_km: route.price_per_km || 0,
    base_price: basePrice,
    booked_seats: bookedSeats,
  };
}

function enrichBooking(db, b) {
  const sched = db.schedules.find((s) => s.schedule_id === b.schedule_id) || {};
  const bus = db.buses.find((bs) => bs.bus_id === sched.bus_id) || {};
  const route = db.routes.find((r) => r.route_id === sched.route_id) || {};
  const pay = db.payments.find((p) => p.booking_id === b.booking_id) || {};
  const user = db.users.find((u) => u.user_id === b.passenger_id) || {};
  const tickets = db.tickets.filter((t) => t.booking_id === b.booking_id);
  return {
    ...b,
    passenger_name: user.name || '',
    email: user.email || '',
    travel_date: sched.travel_date,
    departure_time: sched.departure_time,
    arrival_time: sched.arrival_time,
    bus_number: bus.bus_number,
    bus_type: bus.bus_type,
    driver_name: bus.driver_name,
    source: route.source,
    destination: route.destination,
    distance: route.distance,
    payment_status: pay.payment_status || null,
    payment_method: pay.payment_method || null,
    transaction_id: pay.transaction_id || null,
    tickets,
  };
}

export async function handleBusDemoRequest(config) {
  const db = loadDb();
  const method = String(config.method || 'get').toUpperCase();
  const rawUrl = String(config.url || '/');
  const [pathname] = rawUrl.split('?');
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const params = config.params || {};
  const body = parseBody(config.data);

  const ok = (data, status = 200) => ({ data, status, statusText: 'OK', headers: {}, config });

  // Auth
  if (method === 'POST' && path === '/auth/login') {
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const user = db.users.find((u) => u.email.toLowerCase() === email && u.password === password);
    if (!user) throw makeError(401, 'Invalid email or password');
    const { password: _pw, ...safeUser } = user;
    return ok({
      token: `${TOKEN_PREFIX}${user.user_id}`,
      user: { userId: user.user_id, ...safeUser },
    });
  }

  if (method === 'POST' && path === '/auth/register') {
    const email = String(body.email || '').trim().toLowerCase();
    if (!body.name || !email || !body.password) {
      throw makeError(400, 'Name, email and password are required');
    }
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      throw makeError(409, 'Email is already registered');
    }
    const newUser = {
      user_id: db.nextIds.user++,
      name: String(body.name).trim(),
      email,
      phone: String(body.phone || '').trim(),
      password: String(body.password),
      role: 'passenger',
    };
    db.users.push(newUser);
    saveDb(db);
    const { password: _pw, ...safeUser } = newUser;
    return ok({
      token: `${TOKEN_PREFIX}${newUser.user_id}`,
      user: { userId: newUser.user_id, ...safeUser },
    }, 201);
  }

  // Public schedules, buses, routes
  if (method === 'GET' && path === '/schedules') {
    const list = db.schedules
      .filter((s) => s.status === 'active')
      .map((s) => enrichSchedule(db, s))
      .filter((s) => {
        if (params.source && s.source.toLowerCase() !== String(params.source).toLowerCase()) return false;
        if (params.destination && s.destination.toLowerCase() !== String(params.destination).toLowerCase()) return false;
        if (params.travel_date && s.travel_date !== params.travel_date) return false;
        return true;
      })
      .sort((a, b) => a.departure_time.localeCompare(b.departure_time));
    return ok(list);
  }

  if (method === 'GET' && path === '/buses') {
    return ok(db.buses);
  }

  if (method === 'GET' && path === '/routes') {
    return ok(db.routes);
  }

  const schedMatch = path.match(/^\/schedules\/(\d+)$/);
  if (method === 'GET' && schedMatch) {
    const s = db.schedules.find((item) => item.schedule_id === Number(schedMatch[1]));
    if (!s) throw makeError(404, 'Schedule not found');
    return ok(enrichSchedule(db, s));
  }

  // Protected routes
  const user = getCurrentUser(db, config);

  if (method === 'GET' && path === '/schedules/admin/all') {
    return ok(db.schedules.map((s) => enrichSchedule(db, s)));
  }

  if (method === 'POST' && path === '/buses') {
    const newBus = {
      bus_id: db.nextIds.bus++,
      bus_number: String(body.bus_number || '').trim(),
      bus_type: body.bus_type || 'AC Seater',
      capacity: Number(body.capacity || 40),
      driver_name: String(body.driver_name || '').trim(),
      amenities: Array.isArray(body.amenities) ? body.amenities : [],
    };
    db.buses.push(newBus);
    saveDb(db);
    return ok(newBus, 201);
  }

  const busDelMatch = path.match(/^\/buses\/(\d+)$/);
  if (method === 'DELETE' && busDelMatch) {
    const busId = Number(busDelMatch[1]);
    db.buses = db.buses.filter((b) => b.bus_id !== busId);
    db.schedules = db.schedules.filter((s) => s.bus_id !== busId);
    saveDb(db);
    return ok({ message: 'Bus deleted' });
  }

  if (method === 'POST' && path === '/routes') {
    const newRoute = {
      route_id: db.nextIds.route++,
      source: String(body.source || '').trim(),
      destination: String(body.destination || '').trim(),
      distance: Number(body.distance || 0),
      price_per_km: Number(body.price_per_km || 1.5),
    };
    db.routes.push(newRoute);
    saveDb(db);
    return ok(newRoute, 201);
  }

  if (method === 'POST' && path === '/schedules') {
    const bus = db.buses.find((b) => b.bus_id === Number(body.bus_id));
    if (!bus) throw makeError(404, 'Bus not found');
    const newSchedule = {
      schedule_id: db.nextIds.schedule++,
      bus_id: Number(body.bus_id),
      route_id: Number(body.route_id),
      travel_date: body.travel_date,
      departure_time: body.departure_time,
      arrival_time: body.arrival_time,
      available_seats: bus.capacity,
      status: 'active',
    };
    db.schedules.push(newSchedule);
    saveDb(db);
    return ok(enrichSchedule(db, newSchedule), 201);
  }

  const schedUpdMatch = path.match(/^\/schedules\/(\d+)$/);
  if (method === 'PUT' && schedUpdMatch) {
    const sched = db.schedules.find((s) => s.schedule_id === Number(schedUpdMatch[1]));
    if (!sched) throw makeError(404, 'Schedule not found');
    Object.assign(sched, {
      bus_id: Number(body.bus_id ?? sched.bus_id),
      route_id: Number(body.route_id ?? sched.route_id),
      travel_date: body.travel_date ?? sched.travel_date,
      departure_time: body.departure_time ?? sched.departure_time,
      arrival_time: body.arrival_time ?? sched.arrival_time,
      status: body.status ?? sched.status,
    });
    saveDb(db);
    return ok(enrichSchedule(db, sched));
  }

  if (method === 'DELETE' && schedUpdMatch) {
    const schedId = Number(schedUpdMatch[1]);
    db.schedules = db.schedules.filter((s) => s.schedule_id !== schedId);
    saveDb(db);
    return ok({ message: 'Schedule deleted' });
  }

  // Bookings
  if (method === 'POST' && path === '/bookings') {
    const sched = db.schedules.find((s) => s.schedule_id === Number(body.schedule_id));
    if (!sched) throw makeError(404, 'Schedule not found');
    const route = db.routes.find((r) => r.route_id === sched.route_id);
    const seatsBooked = Number(body.seats_booked || 1);
    if (sched.available_seats < seatsBooked) {
      throw makeError(400, `Only ${sched.available_seats} seat(s) available`);
    }

    const totalAmount = Number(((route.distance || 0) * (route.price_per_km || 0) * seatsBooked).toFixed(2));
    const booking = {
      booking_id: db.nextIds.booking++,
      passenger_id: user.user_id,
      schedule_id: sched.schedule_id,
      seats_booked: seatsBooked,
      total_amount: totalAmount,
      status: 'pending',
      booking_date: new Date().toISOString(),
    };
    db.bookings.unshift(booking);

    const seats = Array.isArray(body.seat_numbers) && body.seat_numbers.length === seatsBooked
      ? body.seat_numbers
      : Array.from({ length: seatsBooked }, (_, i) => i + 1);

    const createdTickets = seats.map((seatNum) => {
      const t = { ticket_id: db.nextIds.ticket++, booking_id: booking.booking_id, seat_number: seatNum, ticket_status: 'active' };
      db.tickets.push(t);
      return t;
    });

    sched.available_seats -= seatsBooked;
    db.alerts.unshift({
      alert_id: db.nextIds.alert++,
      passenger_id: user.user_id,
      message: `Booking #${booking.booking_id} created! ${seatsBooked} seat(s) reserved. Complete payment to confirm.`,
      status: 'unread',
      created_at: new Date().toISOString(),
    });
    saveDb(db);
    return ok({ booking: enrichBooking(db, booking), tickets: createdTickets }, 201);
  }

  if (method === 'GET' && path === '/bookings/me') {
    const list = db.bookings
      .filter((b) => b.passenger_id === user.user_id)
      .map((b) => enrichBooking(db, b))
      .sort((a, b) => new Date(b.booking_date) - new Date(a.booking_date));
    return ok(list);
  }

  if (method === 'GET' && path === '/bookings/admin/all') {
    const list = db.bookings
      .map((b) => enrichBooking(db, b))
      .sort((a, b) => new Date(b.booking_date) - new Date(a.booking_date));
    return ok(list);
  }

  const cancelMatch = path.match(/^\/bookings\/(\d+)$/);
  if (method === 'DELETE' && cancelMatch) {
    const bk = db.bookings.find((b) => b.booking_id === Number(cancelMatch[1]) && b.passenger_id === user.user_id);
    if (!bk) throw makeError(404, 'Booking not found');
    bk.status = 'cancelled';
    db.tickets.forEach((t) => {
      if (t.booking_id === bk.booking_id) t.ticket_status = 'cancelled';
    });
    const sched = db.schedules.find((s) => s.schedule_id === bk.schedule_id);
    if (sched) sched.available_seats += bk.seats_booked;
    db.alerts.unshift({
      alert_id: db.nextIds.alert++,
      passenger_id: user.user_id,
      message: `Booking #${bk.booking_id} cancelled. Refund will be processed in 3-5 business days.`,
      status: 'unread',
      created_at: new Date().toISOString(),
    });
    saveDb(db);
    return ok({ message: 'Booking cancelled successfully' });
  }

  // Payments
  if (method === 'POST' && path === '/payments') {
    const bk = db.bookings.find((b) => b.booking_id === Number(body.booking_id));
    if (!bk) throw makeError(404, 'Booking not found');
    bk.status = 'confirmed';
    const txnId = `TXN${Date.now()}`;
    const existingPay = db.payments.find((p) => p.booking_id === bk.booking_id);
    if (existingPay) {
      existingPay.payment_status = 'success';
      existingPay.payment_method = body.payment_method || 'card';
      existingPay.transaction_id = txnId;
      existingPay.paid_at = new Date().toISOString();
    } else {
      db.payments.push({
        payment_id: db.nextIds.payment++,
        booking_id: bk.booking_id,
        amount: bk.total_amount,
        payment_method: body.payment_method || 'card',
        payment_status: 'success',
        transaction_id: txnId,
        paid_at: new Date().toISOString(),
      });
    }
    db.alerts.unshift({
      alert_id: db.nextIds.alert++,
      passenger_id: user.user_id,
      message: `Payment of Rs ${bk.total_amount} succeeded (${txnId}). Booking #${bk.booking_id} is confirmed.`,
      status: 'unread',
      created_at: new Date().toISOString(),
    });
    saveDb(db);
    return ok({ transaction_id: txnId, payment_status: 'success', booking: enrichBooking(db, bk) });
  }

  if (method === 'GET' && path === '/payments/history') {
    const myBookingIds = new Set(db.bookings.filter((b) => b.passenger_id === user.user_id).map((b) => b.booking_id));
    return ok(db.payments.filter((p) => myBookingIds.has(p.booking_id)));
  }

  // Alerts
  if (method === 'GET' && path === '/alerts') {
    return ok(db.alerts.filter((a) => a.passenger_id === user.user_id));
  }

  if (method === 'PUT' && path === '/alerts/read-all') {
    db.alerts.forEach((a) => {
      if (a.passenger_id === user.user_id) a.status = 'read';
    });
    saveDb(db);
    return ok({ message: 'All alerts marked read' });
  }

  const alertReadMatch = path.match(/^\/alerts\/(\d+)\/read$/);
  if (method === 'PUT' && alertReadMatch) {
    const al = db.alerts.find((a) => a.alert_id === Number(alertReadMatch[1]));
    if (al) al.status = 'read';
    saveDb(db);
    return ok(al || {});
  }

  // Admin stats
  if (method === 'GET' && path === '/admin/stats') {
    const revenue = db.payments
      .filter((p) => p.payment_status === 'success')
      .reduce((sum, p) => sum + Number(p.amount || 0), 0);
    return ok({
      totalUsers: db.users.filter((u) => u.role === 'passenger').length,
      totalBuses: db.buses.length,
      totalBookings: db.bookings.length,
      totalRevenue: revenue,
    });
  }

  throw makeError(404, `Route not found: ${method} ${path}`);
}
