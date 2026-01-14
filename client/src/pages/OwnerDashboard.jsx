import { useEffect, useState } from "react";
import { api } from "../api/api";
import { socket } from "../sockets/socket";

export default function OwnerDashboard() {
  const [queue, setQueue] = useState([]);
  const salonId = "SALON_ID_FROM_API";

  const fetchQueue = async () => {
    const res = await api.get(`/bookings/salon/${salonId}`);
    setQueue(res.data);
  };

  const complete = async id => {
    await api.put(`/bookings/${id}/complete`);
  };

  useEffect(() => {
    socket.emit("join-salon", salonId);
    socket.on("queue-updated", fetchQueue);
    fetchQueue();
  }, []);

  return (
    <div>
      <h2>Salon Queue</h2>
      {queue.map(q => (
        <div key={q._id}>
          <span>{q.position}</span>
          <button onClick={() => complete(q._id)}>Done</button>
        </div>
      ))}
    </div>
  );
}
