import { useEffect, useState } from "react";
import { socket } from "../sockets/socket";
import { api } from "../api/api";

export default function Salon({ salonId }) {
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    socket.emit("join-salon", salonId);
    socket.on("queue-updated", fetchQueue);
    fetchQueue();
  }, []);

  const fetchQueue = async () => {
    const res = await api.get(`/bookings/salon/${salonId}`);
    setQueue(res.data);
  };

  return (
    <div>
      <h2>Queue</h2>
      {queue.map(q => (
        <p key={q._id}>{q.position}</p>
      ))}
    </div>
  );
}
