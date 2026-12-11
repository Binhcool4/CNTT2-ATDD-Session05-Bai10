import {useEffect, useState} from 'react';

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(year, month - 1, day).getDay()];
  return `${weekday}, ${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
}

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [roomId, setRoomId] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setRooms(data);
        if (data.length > 0) setRoomId(String(data[0].id));
        setLoading(false);
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!roomId) return;
    let active = true;
    setLoading(true);
    setError('');
    fetch(`/api/bookings?roomId=${encodeURIComponent(roomId)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được lịch đặt phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setBookings([]);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [roomId]);

  if (loading && rooms.length === 0) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  if (error && rooms.length === 0) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return <div className="empty-state"><p>Chưa có phòng họp nào.</p></div>;
  }

  return (
    <section aria-label="Lịch theo phòng">
      <label className="room-schedule-select">
        Phòng
        <select value={roomId} onChange={(event) => setRoomId(event.target.value)}>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>{room.name}</option>
          ))}
        </select>
      </label>

      {loading && <p className="status-text">Đang tải lịch đặt phòng...</p>}
      {!loading && error && <p className="error-text">{error}</p>}
      {!loading && !error && bookings.length === 0 && (
        <div className="empty-state">
          <p>Phong nay chua co lich dat.</p>
        </div>
      )}
      {!loading && !error && bookings.length > 0 && (
        <div className="booking-list">
          {bookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-info">
                <h2 className="booking-title">{booking.title}</h2>
                <p className="booking-room">{booking.owner}</p>
                <p className="booking-time">
                  {formatDate(booking.date)} · {booking.startTime}-{booking.endTime}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
