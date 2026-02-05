import React, { useEffect, useState } from "react";

function Devices() {
  const [dhcpLeases, setDhcpLeases] = useState([]);
  const [loading, setLoading] = useState(true); // first load only
  const [error, setError] = useState(null);

  const fetchDevices = async (silent = false) => {
    try {
      if (!silent) setLoading(true);

      const dhcpRes = await fetch("http://10.10.2.240:8000/dhcp/all");
      if (!dhcpRes.ok) throw new Error("DHCP API failed");

      const dhcpData = await dhcpRes.json();
      setDhcpLeases(dhcpData.leases || []);

      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load devices");
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices(false); // first load

    const interval = setInterval(() => {
      fetchDevices(true); // silent refresh
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  if (loading) return <p className="p-4">Loading devices...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;

  return (
    <div className="p-4 space-y-8">
      <h1 className="text-2xl font-bold">Connected Devices</h1>

      <section>
        <h2 className="text-xl font-semibold mb-2">
          DHCP Devices ({dhcpLeases.length})
        </h2>

        {dhcpLeases.length === 0 ? (
          <p>No DHCP devices</p>
        ) : (
          <table className="table-auto border-collapse border border-gray-300 w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-2 py-1">MAC</th>
                <th className="border px-2 py-1">IP</th>
                <th className="border px-2 py-1">Status</th>
                <th className="border px-2 py-1">Host Name</th>
                <th className="border px-2 py-1">Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {dhcpLeases.map((d) => (
                <tr key={d.mac_address}>
                  <td className="border px-2 py-1">{d.mac_address}</td>
                  <td className="border px-2 py-1">{d.ip_address}</td>
                  <td className="border px-2 py-1">{d.status}</td>
                  <td className="border px-2 py-1">{d.host_name}</td>
                  <td className="border px-2 py-1">{d.last_seen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default Devices;
