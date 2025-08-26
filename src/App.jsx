import React, { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  X,
  Calendar,
  Users,
  UserCheck,
  Clock,
  Edit2,
  Trash2,
  LayoutDashboard,
  Activity,
  Menu,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  User,
  Heart
} from 'lucide-react';

// Mock Data
const initialPatients = [
  {
    id: 1,
    name: 'John Doe',
    age: 35,
    disease: 'Hypertension',
    phone: '123-456-7890',
    email: 'john.doe@email.com',
    address: '123 Main St, City',
    bloodGroup: 'O+',
    emergencyContact: 'Jane Doe - 098-765-4321'
  },
  {
    id: 2,
    name: 'Jane Smith',
    age: 28,
    disease: 'Type 2 Diabetes',
    phone: '098-765-4321',
    email: 'jane.smith@email.com',
    address: '456 Oak Ave, City',
    bloodGroup: 'A+',
    emergencyContact: 'John Smith - 555-123-4567'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    age: 45,
    disease: 'Coronary Artery Disease',
    phone: '555-123-4567',
    email: 'mike.johnson@email.com',
    address: '789 Pine St, City',
    bloodGroup: 'B+',
    emergencyContact: 'Sarah Johnson - 444-555-6666'
  },
  {
    id: 4,
    name: 'Sarah Wilson',
    age: 32,
    disease: 'Asthma',
    phone: '444-555-6666',
    email: 'sarah.wilson@email.com',
    address: '321 Elm St, City',
    bloodGroup: 'AB+',
    emergencyContact: 'Tom Wilson - 777-888-9999'
  }
];

const initialDoctors = [
  {
    id: 1,
    name: 'Dr. Sarah Wilson',
    specialization: 'Cardiology',
    experience: '10 years',
    phone: '555-CARDIO',
    email: 'dr.wilson@hospital.com',
    qualification: 'MD, FACC',
    room: 'Room 201'
  },
  {
    id: 2,
    name: 'Dr. Michael Brown',
    specialization: 'Internal Medicine',
    experience: '8 years',
    phone: '555-INTERN',
    email: 'dr.brown@hospital.com',
    qualification: 'MD, FACP',
    room: 'Room 105'
  },
  {
    id: 3,
    name: 'Dr. Emily Davis',
    specialization: 'Endocrinology',
    experience: '12 years',
    phone: '555-ENDO',
    email: 'dr.davis@hospital.com',
    qualification: 'MD, FACE',
    room: 'Room 304'
  },
  {
    id: 4,
    name: 'Dr. James Anderson',
    specialization: 'Pulmonology',
    experience: '15 years',
    phone: '555-LUNG',
    email: 'dr.anderson@hospital.com',
    qualification: 'MD, FCCP',
    room: 'Room 208'
  }
];

const initialAppointments = [
  {
    id: 1,
    patientId: 1,
    doctorId: 1,
    date: '2025-08-27',
    time: '10:00',
    status: 'Scheduled',
    type: 'Follow-up',
    notes: 'Blood pressure check'
  },
  {
    id: 2,
    patientId: 2,
    doctorId: 3,
    date: '2025-08-28',
    time: '14:30',
    status: 'Scheduled',
    type: 'Consultation',
    notes: 'Diabetes management review'
  },
  {
    id: 3,
    patientId: 3,
    doctorId: 1,
    date: '2025-08-26',
    time: '09:15',
    status: 'Completed',
    type: 'Check-up',
    notes: 'ECG and stress test completed'
  },
  {
    id: 4,
    patientId: 4,
    doctorId: 4,
    date: '2025-08-29',
    time: '11:00',
    status: 'Scheduled',
    type: 'Treatment',
    notes: 'Inhaler technique review'
  }
];

function Navigation({ navItems, currentPage, onNavigate, isMobileMenuOpen, setIsMobileMenuOpen }) {
  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">MediCare</h1>
              <p className="text-xs text-gray-500">Hospital Management</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`
                    flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }
                  `}
                >
                  <IconComponent className={`w-5 h-5 ${isActive ? 'text-blue-600' : ''}`} />
                  <span className="font-medium">{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3 space-y-2">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }
                  `}
                >
                  <IconComponent className={`w-5 h-5 ${isActive ? 'text-blue-600' : ''}`} />
                  <span className="font-medium">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}

function Dashboard({ patients, doctors, appointments, getPatientName, getDoctorName }) {
  const totalPatients = patients.length;
  const totalDoctors = doctors.length;
  const totalAppointments = appointments.length;
  
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(apt => apt.date === today);

  const statsCards = [
    {
      title: 'Total Patients',
      value: totalPatients,
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      title: 'Total Doctors',
      value: totalDoctors,
      icon: UserCheck,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700'
    },
    {
      title: 'Total Appointments',
      value: totalAppointments,
      icon: Calendar,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700'
    },
    {
      title: 'Today\'s Appointments',
      value: todayAppointments.length,
      icon: Clock,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700'
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening at your hospital today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((card, index) => (
          <div key={index} className={`${card.bgColor} p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
                <p className={`text-3xl font-bold ${card.textColor}`}>{card.value}</p>
              </div>
              <div className={`${card.color} p-3 rounded-lg`}>
                <card.icon className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Appointments */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Recent Appointments</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {appointments.slice(0, 5).map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                    {getPatientName(appointment.patientId)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {getDoctorName(appointment.doctorId)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{appointment.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{appointment.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      appointment.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PatientsPage({ searchTerm, setSearchTerm, filteredPatients, openModal, deletePatient, getBloodGroupColor }) {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Patient Management</h2>
        <button
          onClick={() => openModal('patient')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Patient</span>
        </button>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search patients by name or disease..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <div key={patient.id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{patient.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Age: {patient.age}</span>
                      {patient.bloodGroup && (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBloodGroupColor(patient.bloodGroup)}`}>
                          {patient.bloodGroup}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => openModal('patient', patient)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deletePatient(patient.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium text-gray-700">Medical Condition</span>
                </div>
                <span className="inline-block px-3 py-1 bg-red-50 text-red-700 text-sm rounded-full">
                  {patient.disease}
                </span>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                {patient.phone && (
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>{patient.phone}</span>
                  </div>
                )}
                {patient.email && (
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>{patient.email}</span>
                  </div>
                )}
                {patient.address && (
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{patient.address}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DoctorsPage({
  searchTerm,
  setSearchTerm,
  filterSpecialization,
  setFilterSpecialization,
  filteredDoctors,
  openModal,
  deleteDoctor,
  doctors
}) {
  const specializations = [...new Set(doctors.map(doctor => doctor.specialization))];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Doctor Management</h2>
        <button
          onClick={() => openModal('doctor')}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Doctor</span>
        </button>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search doctors..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={filterSpecialization}
          onChange={(e) => setFilterSpecialization(e.target.value)}
        >
          <option value="">All Specializations</option>
          {specializations.map(spec => (
            <option key={spec} value={spec}>{spec}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <div key={doctor.id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                    <UserCheck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                    <p className="text-sm text-gray-600">{doctor.specialization}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => openModal('doctor', doctor)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteDoctor(doctor.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-700">Experience: </span>
                  <span className="text-sm text-gray-600">{doctor.experience}</span>
                </div>
                {doctor.qualification && (
                  <div>
                    <span className="text-sm font-medium text-gray-700">Qualification: </span>
                    <span className="text-sm text-gray-600">{doctor.qualification}</span>
                  </div>
                )}
                {doctor.room && (
                  <div>
                    <span className="text-sm font-medium text-gray-700">Room: </span>
                    <span className="text-sm text-gray-600">{doctor.room}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-gray-200">
                  {doctor.phone && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-1">
                      <Phone className="w-4 h-4" />
                      <span>{doctor.phone}</span>
                    </div>
                  )}
                  {doctor.email && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span>{doctor.email}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AppointmentsPage({
  searchTerm,
  setSearchTerm,
  filteredAppointments,
  getPatientName,
  getDoctorName,
  updateAppointmentStatus,
  openModal,
  deleteAppointment
}) {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Appointment Management</h2>
        <button
          onClick={() => openModal('appointment')}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Appointment</span>
        </button>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search appointments..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                    {getPatientName(appointment.patientId)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {getDoctorName(appointment.doctorId)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{appointment.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{appointment.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{appointment.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={appointment.status}
                      onChange={(e) => updateAppointmentStatus(appointment.id, e.target.value)}
                      className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-2 focus:ring-blue-500 ${
                        appointment.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        appointment.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                        appointment.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                      <option value="No-show">No-show</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => openModal('appointment', appointment)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteAppointment(appointment.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Modal({
  showModal,
  modalType,
  selectedItem,
  closeModal,
  patientForm,
  setPatientForm,
  doctorForm,
  setDoctorForm,
  appointmentForm,
  setAppointmentForm,
  addOrUpdatePatient,
  addOrUpdateDoctor,
  addOrUpdateAppointment,
  patients,
  doctors
}) {
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              {selectedItem ? 'Edit' : 'Add New'} {' '}
              {modalType === 'patient' && 'Patient'}
              {modalType === 'doctor' && 'Doctor'}
              {modalType === 'appointment' && 'Appointment'}
            </h3>
            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
              <X className="h-5 w-5" />
            </button>
          </div>

          {modalType === 'patient' && (
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Patient Name*"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={patientForm.name}
                onChange={(e) => setPatientForm({...patientForm, name: e.target.value})}
              />
              <input
                type="number"
                placeholder="Age*"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={patientForm.age}
                onChange={(e) => setPatientForm({...patientForm, age: e.target.value})}
              />
              <input
                type="text"
                placeholder="Disease*"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={patientForm.disease}
                onChange={(e) => setPatientForm({...patientForm, disease: e.target.value})}
              />
              <input
                type="text"
                placeholder="Phone Number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={patientForm.phone}
                onChange={(e) => setPatientForm({...patientForm, phone: e.target.value})}
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={patientForm.email}
                onChange={(e) => setPatientForm({...patientForm, email: e.target.value})}
              />
              <input
                type="text"
                placeholder="Address"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={patientForm.address}
                onChange={(e) => setPatientForm({...patientForm, address: e.target.value})}
              />
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={patientForm.bloodGroup}
                onChange={(e) => setPatientForm({...patientForm, bloodGroup: e.target.value})}
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
              <input
                type="text"
                placeholder="Emergency Contact"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={patientForm.emergencyContact}
                onChange={(e) => setPatientForm({...patientForm, emergencyContact: e.target.value})}
              />
              <button
                onClick={addOrUpdatePatient}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {selectedItem ? 'Update Patient' : 'Add Patient'}
              </button>
            </div>
          )}

          {modalType === 'doctor' && (
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Doctor Name*"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={doctorForm.name}
                onChange={(e) => setDoctorForm({...doctorForm, name: e.target.value})}
              />
              <input
                type="text"
                placeholder="Specialization*"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={doctorForm.specialization}
                onChange={(e) => setDoctorForm({...doctorForm, specialization: e.target.value})}
              />
              <input
                type="text"
                placeholder="Experience (e.g., '5 years')"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={doctorForm.experience}
                onChange={(e) => setDoctorForm({...doctorForm, experience: e.target.value})}
              />
              <input
                type="text"
                placeholder="Phone Number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={doctorForm.phone}
                onChange={(e) => setDoctorForm({...doctorForm, phone: e.target.value})}
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={doctorForm.email}
                onChange={(e) => setDoctorForm({...doctorForm, email: e.target.value})}
              />
              <input
                type="text"
                placeholder="Qualification"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={doctorForm.qualification}
                onChange={(e) => setDoctorForm({...doctorForm, qualification: e.target.value})}
              />
              <input
                type="text"
                placeholder="Room Number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={doctorForm.room}
                onChange={(e) => setDoctorForm({...doctorForm, room: e.target.value})}
              />
              <button
                onClick={addOrUpdateDoctor}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                {selectedItem ? 'Update Doctor' : 'Add Doctor'}
              </button>
            </div>
          )}

          {modalType === 'appointment' && (
            <div className="space-y-4">
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={appointmentForm.patientId}
                onChange={(e) => setAppointmentForm({...appointmentForm, patientId: e.target.value})}
              >
                <option value="">Select Patient*</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>{patient.name}</option>
                ))}
              </select>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={appointmentForm.doctorId}
                onChange={(e) => setAppointmentForm({...appointmentForm, doctorId: e.target.value})}
              >
                <option value="">Select Doctor*</option>
                {doctors.map(doctor => (
                  <option key={doctor.id} value={doctor.id}>{doctor.name} - {doctor.specialization}</option>
                ))}
              </select>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={appointmentForm.date}
                onChange={(e) => setAppointmentForm({...appointmentForm, date: e.target.value})}
              />
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={appointmentForm.time}
                onChange={(e) => setAppointmentForm({...appointmentForm, time: e.target.value})}
              />
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={appointmentForm.type}
                onChange={(e) => setAppointmentForm({...appointmentForm, type: e.target.value})}
              >
                <option value="">Select Type</option>
                <option value="Consultation">Consultation</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Check-up">Check-up</option>
                <option value="Treatment">Treatment</option>
                <option value="Emergency">Emergency</option>
              </select>
              <textarea
                placeholder="Notes"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows="3"
                value={appointmentForm.notes}
                onChange={(e) => setAppointmentForm({...appointmentForm, notes: e.target.value})}
              />
              <button
                onClick={addOrUpdateAppointment}
                className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                {selectedItem ? 'Update Appointment' : 'Schedule Appointment'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Local Storage Helper Functions
const getStoredData = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

const setStoredData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

const HospitalManagementSystem = () => {
  // State management with localStorage initialization
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [patients, setPatients] = useState(() => getStoredData('hospital_patients', initialPatients));
  const [doctors, setDoctors] = useState(() => getStoredData('hospital_doctors', initialDoctors));
  const [appointments, setAppointments] = useState(() => getStoredData('hospital_appointments', initialAppointments));
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialization, setFilterSpecialization] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // useEffect hooks to save data to localStorage whenever state changes
  useEffect(() => {
    setStoredData('hospital_patients', patients);
  }, [patients]);

  useEffect(() => {
    setStoredData('hospital_doctors', doctors);
  }, [doctors]);

  useEffect(() => {
    setStoredData('hospital_appointments', appointments);
  }, [appointments]);

  // Form states
  const [patientForm, setPatientForm] = useState({
    name: '', age: '', disease: '', phone: '', email: '', address: '', bloodGroup: '', emergencyContact: ''
  });
  const [doctorForm, setDoctorForm] = useState({
    name: '', specialization: '', experience: '', phone: '', email: '', qualification: '', room: ''
  });
  const [appointmentForm, setAppointmentForm] = useState({
    patientId: '', doctorId: '', date: '', time: '', type: '', notes: ''
  });

  // Navigation items
  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', name: 'Patients', icon: Users },
    { id: 'doctors', name: 'Doctors', icon: UserCheck },
    { id: 'appointments', name: 'Appointments', icon: Calendar }
  ];

  // Modal functions
  const openModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item);
    if (item && type === 'patient') {
      setPatientForm(item);
    } else if (item && type === 'doctor') {
      setDoctorForm(item);
    } else if (item && type === 'appointment') {
      setAppointmentForm({
        ...item,
        patientId: item.patientId.toString(),
        doctorId: item.doctorId.toString()
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
    setPatientForm({
      name: '', age: '', disease: '', phone: '', email: '', address: '', bloodGroup: '', emergencyContact: ''
    });
    setDoctorForm({
      name: '', specialization: '', experience: '', phone: '', email: '', qualification: '', room: ''
    });
    setAppointmentForm({
      patientId: '', doctorId: '', date: '', time: '', type: '', notes: ''
    });
  };

  // CRUD operations
  const addOrUpdatePatient = () => {
    if (patientForm.name && patientForm.age && patientForm.disease) {
      if (selectedItem) {
        // Update existing patient
        const updatedPatients = patients.map(patient =>
          patient.id === selectedItem.id
            ? { ...patient, ...patientForm, age: parseInt(patientForm.age) }
            : patient
        );
        setPatients(updatedPatients);
      } else {
        // Add new patient
        const newPatient = {
          id: Math.max(...patients.map(p => p.id), 0) + 1,
          ...patientForm,
          age: parseInt(patientForm.age)
        };
        setPatients([...patients, newPatient]);
      }
      closeModal();
    }
  };

  const addOrUpdateDoctor = () => {
    if (doctorForm.name && doctorForm.specialization) {
      if (selectedItem) {
        // Update existing doctor
        const updatedDoctors = doctors.map(doctor =>
          doctor.id === selectedItem.id ? { ...doctor, ...doctorForm } : doctor
        );
        setDoctors(updatedDoctors);
      } else {
        // Add new doctor
        const newDoctor = {
          id: Math.max(...doctors.map(d => d.id), 0) + 1,
          ...doctorForm
        };
        setDoctors([...doctors, newDoctor]);
      }
      closeModal();
    }
  };

  const addOrUpdateAppointment = () => {
    if (appointmentForm.patientId && appointmentForm.doctorId && appointmentForm.date && appointmentForm.time) {
      if (selectedItem) {
        // Update existing appointment
        const updatedAppointments = appointments.map(appointment =>
          appointment.id === selectedItem.id
            ? {
                ...appointment,
                ...appointmentForm,
                patientId: parseInt(appointmentForm.patientId),
                doctorId: parseInt(appointmentForm.doctorId)
              }
            : appointment
        );
        setAppointments(updatedAppointments);
      } else {
        // Add new appointment
        const newAppointment = {
          id: Math.max(...appointments.map(a => a.id), 0) + 1,
          ...appointmentForm,
          patientId: parseInt(appointmentForm.patientId),
          doctorId: parseInt(appointmentForm.doctorId),
          status: 'Scheduled'
        };
        setAppointments([...appointments, newAppointment]);
      }
      closeModal();
    }
  };

  const deletePatient = (id) => {
    if (window.confirm('Are you sure you want to delete this patient? This will also remove all related appointments.')) {
      setPatients(patients.filter(patient => patient.id !== id));
      setAppointments(appointments.filter(appointment => appointment.patientId !== id));
    }
  };

  const deleteDoctor = (id) => {
    if (window.confirm('Are you sure you want to delete this doctor? This will also remove all related appointments.')) {
      setDoctors(doctors.filter(doctor => doctor.id !== id));
      setAppointments(appointments.filter(appointment => appointment.doctorId !== id));
    }
  };

  const deleteAppointment = (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      setAppointments(appointments.filter(appointment => appointment.id !== id));
    }
  };

  const updateAppointmentStatus = (id, status) => {
    const updatedAppointments = appointments.map(appointment =>
      appointment.id === id ? { ...appointment, status } : appointment
    );
    setAppointments(updatedAppointments);
  };



  // Helper functions
  const getPatientName = (patientId) => {
    const patient = patients.find(p => p.id === patientId);
    return patient ? patient.name : 'Unknown Patient';
  };

  const getDoctorName = (doctorId) => {
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor ? doctor.name : 'Unknown Doctor';
  };

  const getBloodGroupColor = (bloodGroup) => {
    const colors = {
      'O+': 'bg-red-100 text-red-800',
      'O-': 'bg-red-200 text-red-900',
      'A+': 'bg-blue-100 text-blue-800',
      'A-': 'bg-blue-200 text-blue-900',
      'B+': 'bg-green-100 text-green-800',
      'B-': 'bg-green-200 text-green-900',
      'AB+': 'bg-purple-100 text-purple-800',
      'AB-': 'bg-purple-200 text-purple-900'
    };
    return colors[bloodGroup] || 'bg-gray-100 text-gray-800';
  };

  // Filter functions
  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.disease.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDoctors = doctors.filter(doctor =>
    (doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filterSpecialization === '' || doctor.specialization === filterSpecialization)
  );

  const filteredAppointments = appointments.filter(appointment => {
    const patientName = getPatientName(appointment.patientId).toLowerCase();
    const doctorName = getDoctorName(appointment.doctorId).toLowerCase();
    return (
      patientName.includes(searchTerm.toLowerCase()) ||
      doctorName.includes(searchTerm.toLowerCase()) ||
      appointment.status.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Reset search when changing pages
  const handlePageChange = (pageId) => {
    setCurrentPage(pageId);
    setSearchTerm('');
    setFilterSpecialization('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        navItems={navItems}
        currentPage={currentPage}
        onNavigate={handlePageChange}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <main className="transition-all duration-300 ease-in-out">
        {currentPage === 'dashboard' && (
          <Dashboard
            patients={patients}
            doctors={doctors}
            appointments={appointments}
            getPatientName={getPatientName}
            getDoctorName={getDoctorName}
          />
        )}

        {currentPage === 'patients' && (
          <PatientsPage
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filteredPatients={filteredPatients}
            openModal={openModal}
            deletePatient={deletePatient}
            getBloodGroupColor={getBloodGroupColor}
          />
        )}

        {currentPage === 'doctors' && (
          <DoctorsPage
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterSpecialization={filterSpecialization}
            setFilterSpecialization={setFilterSpecialization}
            filteredDoctors={filteredDoctors}
            openModal={openModal}
            deleteDoctor={deleteDoctor}
            doctors={doctors}
          />
        )}

        {currentPage === 'appointments' && (
          <AppointmentsPage
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filteredAppointments={filteredAppointments}
            getPatientName={getPatientName}
            getDoctorName={getDoctorName}
            updateAppointmentStatus={updateAppointmentStatus}
            openModal={openModal}
            deleteAppointment={deleteAppointment}
          />
        )}
      </main>

      <Modal
        showModal={showModal}
        modalType={modalType}
        selectedItem={selectedItem}
        closeModal={closeModal}
        patientForm={patientForm}
        setPatientForm={setPatientForm}
        doctorForm={doctorForm}
        setDoctorForm={setDoctorForm}
        appointmentForm={appointmentForm}
        setAppointmentForm={setAppointmentForm}
        addOrUpdatePatient={addOrUpdatePatient}
        addOrUpdateDoctor={addOrUpdateDoctor}
        addOrUpdateAppointment={addOrUpdateAppointment}
        patients={patients}
        doctors={doctors}
      />
    </div>
  );
};

export default HospitalManagementSystem;