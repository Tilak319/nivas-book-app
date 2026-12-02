import React, { useState } from 'react';
import { 
  Building2, Users, ShieldCheck, CreditCard, Wrench, 
  BellRing, Plus, CheckCircle, Clock, Search, LogOut 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('admin');
  const [visitorModal, setVisitorModal] = useState(false);
  const [visitors, setVisitors] = useState([
    { id: 1, name: 'Amit Kumar', code: '8492', status: 'Approved', type: 'Guest', flat: 'A-304' },
    { id: 2, name: 'Amazon Delivery', code: '1102', status: 'Pending Gate', type: 'Delivery', flat: 'A-304' },
  ]);
  const [newGuest, setNewGuest] = useState('');

  const handleAddVisitor = (e) => {
    e.preventDefault();
    if (!newGuest) return;
    const newEntry = {
      id: Date.now(),
      name: newGuest,
      code: Math.floor(1000 + Math.random() * 9000).toString(),
      status: 'Approved',
      type: 'Guest',
      flat: 'A-304'
    };
    setVisitors([newEntry, ...visitors]);
    setNewGuest('');
    setVisitorModal(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Navbar */}
      <header className="bg-indigo-900 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Building2 className="h-8 w-8 text-indigo-400" />
            <div>
              <span className="font-bold text-xl tracking-tight">NIVASBOOK</span>
              <span className="text-xs text-indigo-200 block -mt-1">Rajora's Society</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="bg-indigo-800 p-1 rounded-lg flex text-xs font-semibold">
              <button 
                onClick={() => setActiveTab('admin')} 
                className={`px-3 py-1.5 rounded-md transition ${activeTab === 'admin' ? 'bg-indigo-600 text-white shadow' : 'text-indigo-200 hover:text-white'}`}
              >
                Admin View
              </button>
              <button 
                onClick={() => setActiveTab('resident')} 
                className={`px-3 py-1.5 rounded-md transition ${activeTab === 'resident' ? 'bg-indigo-600 text-white shadow' : 'text-indigo-200 hover:text-white'}`}
              >
                Resident View
              </button>
            </div>
            <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold border border-indigo-400">
              T
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar Nav */}
        <aside className="md:col-span-1 bg-white p-4 rounded-xl shadow-sm border border-slate-200 h-fit space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Navigation</div>
          <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg bg-indigo-50 text-indigo-700 font-medium">
            <Building2 className="w-5 h-5" />
            <span>Dashboard</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 transition">
            <ShieldCheck className="w-5 h-5" />
            <span>Gate & Visitors</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 transition">
            <CreditCard className="w-5 h-5" />
            <span>Maintenance Bills</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 transition">
            <Wrench className="w-5 h-5" />
            <span>Helpdesk Tickets</span>
          </a>
        </aside>

        {/* Dashboard View Section */}
        <section className="md:col-span-3 space-y-6">
          {activeTab === 'admin' ? (
            <>
              {/* Admin KPI Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-sm font-medium text-slate-500">Total Monthly Collection</div>
                  <div className="text-2xl font-bold text-slate-800 mt-1">₹ 4,25,000</div>
                  <span className="text-xs text-emerald-600 font-medium">↑ 92% Collected</span>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-sm font-medium text-slate-500">Open Tickets</div>
                  <div className="text-2xl font-bold text-amber-600 mt-1">12 Pending</div>
                  <span className="text-xs text-slate-400">4 Escalated SLA</span>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-sm font-medium text-slate-500">Active Gate Entries</div>
                  <div className="text-2xl font-bold text-indigo-600 mt-1">28 Inside</div>
                  <span className="text-xs text-slate-400">Security Gate #1 & #2</span>
                </div>
              </div>

              {/* Maintenance Table */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="font-semibold text-slate-800">Recent Society Dues</h3>
                  <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                    + Generate Invoices
                  </button>
                </div>
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-slate-400 font-medium border-b border-slate-100">
                    <tr>
                      <th className="p-3">Flat</th>
                      <th className="p-3">Resident</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Due Date</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">A-101</td>
                      <td className="p-3">R. Sharma</td>
                      <td className="p-3">₹ 3,500</td>
                      <td className="p-3">05 Dec 2026</td>
                      <td className="p-3"><span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs font-semibold">PAID</span></td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">B-402</td>
                      <td className="p-3">V. Patel</td>
                      <td className="p-3">₹ 3,500</td>
                      <td className="p-3">05 Dec 2026</td>
                      <td className="p-3"><span className="px-2 py-1 bg-rose-100 text-rose-700 rounded-md text-xs font-semibold">OVERDUE</span></td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">A-304</td>
                      <td className="p-3">Tilak Rajora</td>
                      <td className="p-3">₹ 3,500</td>
                      <td className="p-3">10 Dec 2026</td>
                      <td className="p-3"><span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-md text-xs font-semibold">PENDING</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <>
              {/* Resident Visitor Management */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">My Pre-Approved Visitor Passes</h2>
                    <p className="text-sm text-slate-500">Unit A-304 | Tilak Rajora</p>
                  </div>
                  <button 
                    onClick={() => setVisitorModal(true)} 
                    className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Pre-Approve Visitor</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {visitors.map((v) => (
                    <div key={v.id} className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex justify-between items-center">
                      <div>
                        <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">{v.type}</div>
                        <div className="font-bold text-slate-800 text-base">{v.name}</div>
                        <div className="text-xs text-slate-500 mt-1">Pass Code: <span className="font-mono font-bold text-slate-700">{v.code}</span></div>
                      </div>
                      <span className={`px-2.5 py-1 text-xs rounded-full font-semibold ${v.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {v.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>
      </main>

      {/* Pre-Approve Modal */}
      {visitorModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-800">Pre-Approve Guest Entry</h3>
            <form onSubmit={handleAddVisitor} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Guest Name</label>
                <input 
                  type="text" 
                  required 
                  value={newGuest} 
                  onChange={(e) => setNewGuest(e.target.value)} 
                  placeholder="e.g. Ramesh Kumar" 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button 
                  type="button" 
                  onClick={() => setVisitorModal(false)} 
                  className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
                >
                  Generate Pass
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
