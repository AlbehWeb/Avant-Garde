import React, { useState, useEffect } from "react";
import { 
  Crown, 
  Shield, 
  Users, 
  Settings,
  AlertTriangle,
  CheckCircle,
  UserCog,
  X,
  Search
} from "lucide-react";
import { UserProfile } from "../types";

// Mock Data
const MOCK_CURRENT_USER: UserProfile = {
  id: 1,
  full_name: "Alex Executive",
  email: "alex@synergy.os",
  executive_role: "CEO",
  department: "Executive"
};

const MOCK_USERS: UserProfile[] = [
  { id: 1, full_name: 'Alex Executive', email: 'alex@synergy.os', executive_role: 'CEO', department: 'Executive' },
  { id: 2, full_name: 'Sarah Connor', email: 'sarah@synergy.os', executive_role: 'COO', department: 'Operations' },
  { id: 3, full_name: 'Tony Stark', email: 'tony@synergy.os', executive_role: 'CTO', department: 'Engineering' },
  { id: 4, full_name: 'Pepper Potts', email: 'pepper@synergy.os', executive_role: 'CFO', department: 'Finance' },
  { id: 5, full_name: 'Lucia Mendez', email: 'lucia@synergy.os', executive_role: 'CMO', department: 'Marketing' },
  { id: 6, full_name: 'John Smith', email: 'john@synergy.os', executive_role: 'Employee', department: 'Sales' },
  { id: 7, full_name: 'Jane Doe', email: 'jane@synergy.os', executive_role: 'Manager', department: 'HR' },
];

export default function Administration() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'users' | 'permissions' | 'system'>('users');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
        setCurrentUser(MOCK_CURRENT_USER);
        setUsers(MOCK_USERS);
        setIsLoading(false);
    }, 800);
  };

  const handleRoleUpdate = (userId: number, newRole: string) => {
    const updatedUsers = users.map(u => {
        if (u.id === userId) {
            return { ...u, executive_role: newRole, department: getDefaultDepartment(newRole) };
        }
        return u;
    });
    setUsers(updatedUsers);
    setEditingUser(null);
  };

  const getDefaultDepartment = (role: string) => {
    const departments: Record<string, string> = {
      "CEO": "Executive",
      "CFO": "Finance",
      "CMO": "Marketing",
      "CTO": "Engineering",
      "CHRO": "HR",
      "COO": "Operations",
      "Director": "Operations",
      "Manager": "Operations",
      "Employee": "Operations"
    };
    return departments[role] || "Operations";
  };

  const getDefaultPermissions = (role: string) => {
    const basePermissions = {
      view_analytics: true,
      view_team_mood: false,
      view_financial_data: false,
      create_strategies: false,
      approve_budgets: false,
      manage_all_projects: false,
      manage_employees: false,
      create_franchises: false,
      manage_infrastructure: false,
      approve_expenses: false,
      export_data: false,
      system_administration: false
    };

    const rolePermissions: Record<string, any> = {
      "CEO": Object.fromEntries(Object.keys(basePermissions).map(key => [key, true])),
      "CFO": {
        ...basePermissions,
        view_financial_data: true,
        approve_budgets: true,
        approve_expenses: true,
        export_data: true,
        create_strategies: true
      },
      "CMO": {
        ...basePermissions,
        view_team_mood: true,
        create_strategies: true,
        manage_employees: true,
        export_data: true
      },
      "CTO": {
        ...basePermissions,
        manage_all_projects: true,
        manage_infrastructure: true,
        create_strategies: true,
        export_data: true
      },
      "CHRO": {
        ...basePermissions,
        view_team_mood: true,
        manage_employees: true,
        export_data: true
      },
      "COO": {
        ...basePermissions,
        manage_all_projects: true,
        create_strategies: true,
        approve_expenses: true,
        export_data: true
      }
    };

    return rolePermissions[role] || basePermissions;
  };

  const getRoleBadgeColor = (role: string) => {
    const colors: Record<string, string> = {
      "CEO": "bg-yellow-100 text-yellow-800 border-yellow-200",
      "CFO": "bg-green-100 text-green-800 border-green-200",
      "CMO": "bg-purple-100 text-purple-800 border-purple-200",
      "CTO": "bg-blue-100 text-blue-800 border-blue-200",
      "CHRO": "bg-pink-100 text-pink-800 border-pink-200",
      "COO": "bg-indigo-100 text-indigo-800 border-indigo-200",
      "Director": "bg-orange-100 text-orange-800 border-orange-200",
      "Manager": "bg-gray-100 text-gray-800 border-gray-200",
      "Employee": "bg-slate-100 text-slate-800 border-slate-200"
    };
    return colors[role] || colors["Employee"];
  };

  if (!currentUser || currentUser.executive_role !== "CEO") {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start">
          <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 mr-3" />
          <div>
             <h3 className="text-red-800 font-bold text-sm">Acceso Denegado</h3>
             <p className="text-red-700 text-sm mt-1">
                Solo el CEO tiene acceso a este panel de administración.
             </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-200">
            <Crown className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Panel de Administración
            </h1>
            <p className="text-slate-500 text-sm">
              Gestión de usuarios, permisos y accesos del sistema
            </p>
          </div>
        </div>
        <span className="bg-yellow-50 text-yellow-700 border border-yellow-200 px-4 py-2 rounded-lg text-sm font-bold flex items-center">
          <Crown className="w-4 h-4 mr-2" />
          CEO Access
        </span>
      </div>

      {/* Tabs Navigation */}
      <div className="flex space-x-1 bg-white p-1 rounded-xl border border-slate-200 w-fit shadow-sm">
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'users' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <div className="flex items-center"><Users className="w-4 h-4 mr-2" /> Usuarios</div>
          </button>
          <button 
            onClick={() => setActiveTab('permissions')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'permissions' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <div className="flex items-center"><Shield className="w-4 h-4 mr-2" /> Permisos</div>
          </button>
          <button 
            onClick={() => setActiveTab('system')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'system' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
             <div className="flex items-center"><Settings className="w-4 h-4 mr-2" /> Sistema</div>
          </button>
      </div>

      {/* USERS TAB */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900">Usuarios del Sistema</h3>
              <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="Buscar usuario..." className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            
            <div className="p-6">
              {isLoading ? (
                <div className="space-y-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="flex items-center space-x-4 animate-pulse">
                      <div className="h-12 w-12 bg-slate-200 rounded-full" />
                      <div className="space-y-2 flex-1">
                        <div className="h-4 bg-slate-200 rounded w-1/4" />
                        <div className="h-3 bg-slate-200 rounded w-1/6" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-sm">
                          {user.full_name?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 text-sm">
                            {user.full_name || 'Usuario'}
                          </h3>
                          <p className="text-slate-500 text-xs">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getRoleBadgeColor(user.executive_role)}`}>
                              {user.executive_role || 'Employee'}
                            </span>
                            <span className="px-2 py-0.5 rounded text-xs text-slate-500 border border-slate-200 bg-white">
                              {user.department || 'Operations'}
                            </span>
                        </div>
                        <button
                          onClick={() => setEditingUser(user)}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          <UserCog className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
        </div>
      )}

      {/* PERMISSIONS TAB */}
      {activeTab === 'permissions' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50">
              <h3 className="font-bold text-slate-900">Matriz de Permisos por Rol</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                      <th className="text-left px-6 py-3 font-semibold">Permiso</th>
                      <th className="text-center px-4 py-3 font-semibold">CEO</th>
                      <th className="text-center px-4 py-3 font-semibold">CFO</th>
                      <th className="text-center px-4 py-3 font-semibold">CMO</th>
                      <th className="text-center px-4 py-3 font-semibold">CTO</th>
                      <th className="text-center px-4 py-3 font-semibold">COO</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {Object.keys(getDefaultPermissions("Employee")).map((permission) => (
                      <tr key={permission} className="hover:bg-slate-50">
                        <td className="px-6 py-3 font-medium text-slate-700">
                          {permission.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </td>
                        {["CEO", "CFO", "CMO", "CTO", "COO"].map((role) => (
                          <td key={role} className="px-4 py-3 text-center">
                            {getDefaultPermissions(role)[permission] ? (
                              <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                            ) : (
                              <div className="w-1.5 h-1.5 bg-slate-200 rounded-full mx-auto"></div>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
        </div>
      )}

      {/* SYSTEM TAB */}
      {activeTab === 'system' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 flex flex-col items-center justify-center text-center animate-fade-in py-16">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <Settings className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Configuración del Sistema</h3>
            <p className="text-slate-500 max-w-md mt-2">
                Las configuraciones avanzadas de seguridad, backup y auditoría estarán disponibles en la próxima versión Enterprise.
            </p>
            <button className="mt-6 px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
                Ver Logs de Auditoría
            </button>
        </div>
      )}

      {/* EDIT MODAL */}
      {editingUser && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900">Editar Rol: {editingUser.full_name}</h3>
              <button onClick={() => setEditingUser(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Rol Ejecutivo Asignado</label>
                <select
                  className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={editingUser.executive_role}
                  onChange={(e) => handleRoleUpdate(editingUser.id, e.target.value)}
                >
                    <option value="CEO">CEO - Chief Executive Officer</option>
                    <option value="CFO">CFO - Chief Financial Officer</option>
                    <option value="CMO">CMO - Chief Marketing Officer</option>
                    <option value="CTO">CTO - Chief Technology Officer</option>
                    <option value="CHRO">CHRO - Chief Human Resources Officer</option>
                    <option value="COO">COO - Chief Operating Officer</option>
                    <option value="Director">Director</option>
                    <option value="Manager">Manager</option>
                    <option value="Employee">Employee</option>
                </select>
                <p className="text-xs text-slate-500 mt-2">
                    Cambiar el rol actualizará automáticamente los permisos y el departamento del usuario.
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end">
                <button 
                    onClick={() => setEditingUser(null)}
                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 mr-2"
                >
                    Cancelar
                </button>
                <button 
                    onClick={() => setEditingUser(null)}
                    className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800"
                >
                    Guardar Cambios
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}