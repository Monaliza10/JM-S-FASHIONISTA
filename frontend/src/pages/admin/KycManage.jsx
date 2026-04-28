import { useEffect, useState } from 'react';
import api from '../../lib/axios';

export default function KycManage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [notes, setNotes] = useState({});

  const fetchPending = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/verifications/pending');
      setUsers(res.data.data || []);
    } catch (err) {
      console.error('Failed to fetch pending KYC:', err);
      alert(err.response?.data?.message || 'Failed to load pending KYC.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const setStatus = async (userId, status) => {
    try {
      setUpdatingId(userId);
      await api.post(`/admin/verifications/${userId}/verify`, {
        status,
        notes: notes[userId] || null,
      });
      await fetchPending();
    } catch (err) {
      console.error('Failed to update KYC status:', err);
      alert(err.response?.data?.message || 'Failed to update KYC status.');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className="p-12 text-center text-gray-500">Loading KYC submissions...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">KYC Submissions</h1>
        <button onClick={fetchPending} className="px-4 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm font-semibold">
          Refresh
        </button>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Documents</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-sm text-gray-500">
                    No pending KYC submissions.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50 transition-colors align-top">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">{u.name}</div>
                      <div className="text-sm text-gray-500">{u.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {u.id_type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {u.id_number}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex flex-col gap-2">
                        {u.id_front_path ? (
                          <a className="text-primary-600 hover:text-primary-500 font-semibold" href={`/storage/${u.id_front_path}`} target="_blank" rel="noreferrer">
                            View front
                          </a>
                        ) : (
                          <span className="text-gray-400">No front</span>
                        )}
                        {u.id_back_path ? (
                          <a className="text-primary-600 hover:text-primary-500 font-semibold" href={`/storage/${u.id_back_path}`} target="_blank" rel="noreferrer">
                            View back
                          </a>
                        ) : (
                          <span className="text-gray-400">No back</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      <textarea
                        rows={3}
                        value={notes[u.id] || ''}
                        onChange={(e) => setNotes(prev => ({ ...prev, [u.id]: e.target.value }))}
                        className="w-72 max-w-[60vw] border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Optional notes (e.g. blurry photo, resubmit)"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setStatus(u.id, 'verified')}
                          disabled={updatingId === u.id}
                          className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => setStatus(u.id, 'rejected')}
                          disabled={updatingId === u.id}
                          className="px-4 py-2 rounded-lg bg-rose-600 text-white font-semibold hover:bg-rose-700 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

