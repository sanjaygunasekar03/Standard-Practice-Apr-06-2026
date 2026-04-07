import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Eye, EyeOff, MoreHorizontal, Check, Clock, Zap, Save, Copy, History, Trash2, HelpCircle, Edit, CheckCircle, Upload, Plus, Download, X } from 'lucide-react';

const EditBatchPage = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const [batchTitle, setBatchTitle] = useState('New Batch - AC Apr 02, 2026 [2]');
  const [selectedTemplate, setSelectedTemplate] = useState(templateId);
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const fileInputRef = React.useRef(null);

  const handleContinue = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
      setBatchTitle('New Batch - AC Apr 02, 2026 [3]');
    } else if (currentStep === 2) {
      setCurrentStep(3);
    }
  };

  const [formData, setFormData] = useState({
    'claim-status': {
      conditions: [
        {
          id: 'paid',
          name: 'Paid',
          visible: true,
          fields: [
            { id: 'transaction_check_number', name: 'Transaction/Check Number', visible: true, required: false },
            { id: 'amount_paid', name: 'Amount Paid', visible: true, required: false },
            { id: 'claim_paid_date', name: 'Claim Paid Date', visible: true, required: false },
            { id: 'patient_responsibility', name: 'Patient Responsibility', visible: true, required: false },
            { id: 'eft_number', name: 'EFT Number', visible: true, required: false }
          ]
        },
        {
          id: 'denied',
          name: 'Denied',
          visible: true,
          fields: [
            { id: 'denial_reason', name: 'Denial Reason', visible: true, required: false },
            { id: 'received_date', name: 'Received Date', visible: true, required: false },
            { id: 'claim_number', name: 'Claim Number', visible: true, required: false }
          ]
        },
        {
          id: 'in_progress',
          name: 'In Progress',
          visible: true,
          fields: [
            { id: 'expected_processing_time', name: 'Expected Processing Time', visible: true, required: false }
          ]
        }
      ]
    }
  });

  const templates = [
    { id: 'tpl_001', name: '11.20 Claim Status - IVR Only Call' }
  ];

  const toggleFieldVisibility = (conditionId, fieldId) => {
    setFormData(prev => ({
      ...prev,
      'claim-status': {
        ...prev['claim-status'],
        conditions: prev['claim-status'].conditions.map(condition =>
          condition.id === conditionId
            ? {
                ...condition,
                fields: condition.fields.map(field =>
                  field.id === fieldId
                    ? { ...field, visible: !field.visible }
                    : field
                )
              }
            : condition
        )
      }
    }));
  };

  const getTotalFields = () => {
    return formData['claim-status'].conditions.reduce((total, condition) => total + condition.fields.length, 0);
  };

  const getRequiredFields = () => {
    return 1;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setUploadStatus('error');
      setUploadedFile(null);
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadStatus('error');
      setUploadedFile(null);
      return;
    }
    setUploadedFile(file);
    setUploadStatus('success');
    setTimeout(() => {
      setUploadStatus(null);
    }, 3000);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setUploadStatus(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownloadTemplate = () => {
    const csvContent = `phone_number,patient_name,claim_number,insurance_provider
+15551234567,John Doe,CLM001,Blue Cross Blue Shield
+15559876543,Jane Smith,CLM002,United Healthcare
+15551111111,Bob Johnson,CLM003,Aetna`;
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'call_batch_template.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleAddCall = () => {
    alert('Add Call functionality would open a modal to manually enter call details.');
  };

  const handleSaveAndClose = () => {
    if (window.confirm('Save changes and return to dashboard?')) {
      navigate('/');
    }
  };

  const handleSaveAsTemplate = () => {
    alert('Save as new template functionality would create a new template.');
  };

  const handleDuplicateBatch = () => {
    alert('Duplicate call batch functionality would create a copy.');
  };

  const handleViewHistory = () => {
    alert('View batch history functionality would show the change history.');
  };

  const handleDeleteBatch = () => {
    if (window.confirm('Are you sure you want to delete this batch?')) {
      navigate('/');
    }
  };

  const handleScheduleBatch = () => {
    if (window.confirm('Schedule this batch and return to dashboard?')) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      {/* Top Navigation */}
      <div className="bg-white border-b border-[#EAECEF] px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center text-[#717784] hover:text-[#1A1C21] transition-colors">
              <ChevronLeft size={20} className="mr-2" />
              Dashboard
            </Link>
            <span className="text-[#98A2B3]">›</span>
            <span className="text-[#1A1C21] font-medium">Call Batch</span>
          </div>
        </div>
        <div className="mt-4">
          <h1 className="text-2xl font-bold text-[#1A1C21]">Edit Call Batch</h1>
        </div>
      </div>

      {/* Horizontal Stepper */}
      <div className="bg-white border-b border-[#EAECEF] px-8 py-6">
        <div className="flex items-center justify-center space-x-8">
          <div className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${currentStep >= 1 ? 'bg-[#00B8D9]' : 'border-2 border-[#D0D5DD] text-[#98A2B3]'}`}>
              {currentStep > 1 ? <Check size={16} /> : 1}
            </div>
            <span className={`font-semibold ${currentStep >= 1 ? 'text-[#1A1C21]' : 'text-[#98A2B3]'}`}>Info to Collect</span>
          </div>
          <div className={`w-16 h-px ${currentStep > 1 ? 'bg-[#00B8D9]' : 'bg-[#EAECEF]'}`}></div>
          <div className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${currentStep >= 2 ? 'bg-[#00B8D9]' : 'border-2 border-[#D0D5DD] text-[#98A2B3]'}`}>
              {currentStep > 2 ? <Check size={16} /> : 2}
            </div>
            <span className={`font-semibold ${currentStep >= 2 ? 'text-[#1A1C21]' : 'text-[#98A2B3]'}`}>Upload Data</span>
          </div>
          <div className={`w-16 h-px ${currentStep > 2 ? 'bg-[#00B8D9]' : 'bg-[#EAECEF]'}`}></div>
          <div className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${currentStep >= 3 ? 'bg-[#00B8D9]' : 'border-2 border-[#D0D5DD] text-[#98A2B3]'}`}>
              {currentStep > 3 ? <Check size={16} /> : 3}
            </div>
            <span className={`font-semibold ${currentStep >= 3 ? 'text-[#1A1C21]' : 'text-[#98A2B3]'}`}>Review & Schedule</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex max-w-7xl mx-auto px-8 py-8 space-x-8">
        {/* Left Sidebar */}
        <div className="w-80 space-y-6">
          <div className="bg-white border border-[#EAECEF] rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-bold text-[#6929C4] bg-[#F1EBFA] px-3 py-1 rounded">Draft</span>
              <button className="text-[#98A2B3] hover:text-[#1A1C21]">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#4A4F59] mb-2 uppercase tracking-wider">Batch Title</label>
                <input
                  type="text"
                  value={batchTitle}
                  onChange={(e) => setBatchTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-[#D0D5DD] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00B8D9]"
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#717784]">Call Type</span>
                  <span className="text-sm font-bold text-[#6929C4] bg-[#F1EBFA] px-2 py-1 rounded">Claims (IVR)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#717784]">Goal</span>
                  <span className="text-[#1A1C21] font-medium">Claim Status</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#717784]">To</span>
                  <span className="text-[#1A1C21] font-medium">Insurance</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#717784]">Regarding</span>
                  <span className="text-[#1A1C21] font-medium">Patient</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#717784]">Batch ID</span>
                  <span className="text-[#1A1C21] font-medium">B-1035</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#EAECEF] rounded-xl p-6">
            <h3 className="font-bold text-[#1A1C21] mb-4">Batch Activity</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#717784]">Status</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 border-2 border-dashed border-[#00B8D9] rounded-full"></div>
                  <span className="text-sm font-medium text-[#1A1C21]">Draft</span>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#717784]">Calls</span>
                <span className="text-[#1A1C21] font-medium">—</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#717784]">Scheduled</span>
                <span className="text-[#1A1C21] font-medium">Not scheduled</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#717784]">Batch Speed</span>
                <div className="flex items-center space-x-1">
                  <Zap size={14} className="text-[#00B8D9]" />
                  <span className="text-sm font-medium text-[#1A1C21]">Max</span>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#717784]">Created</span>
                <span className="text-[#1A1C21] font-medium">AC 4/2/2026 3:36 AM</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#EAECEF] rounded-xl p-6">
            <div className="space-y-3">
              <button onClick={handleSaveAsTemplate} className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-[#4A4F59] hover:bg-[#F7F8FA] rounded-lg transition-colors">
                <Save size={16} />
                <span>Save as new template</span>
              </button>
              <button onClick={handleDuplicateBatch} className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-[#4A4F59] hover:bg-[#F7F8FA] rounded-lg transition-colors">
                <Copy size={16} />
                <span>Duplicate call batch</span>
              </button>
              <button onClick={handleViewHistory} className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-[#4A4F59] hover:bg-[#F7F8FA] rounded-lg transition-colors">
                <History size={16} />
                <span>View batch history</span>
              </button>
              <button onClick={handleDeleteBatch} className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <Trash2 size={16} />
                <span>Delete call batch</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">
          {currentStep === 1 && (
            <div className="bg-white border border-[#EAECEF] rounded-xl">
              <div className="p-8 border-b border-[#EAECEF]">
                <h2 className="text-xl font-bold text-[#1A1C21] mb-2">Collect info via IVR only</h2>
              </div>
              <div className="p-8">
                <div className="mb-8">
                  <p className="text-sm text-[#717784] mb-6">
                    Review info to collect: Confirm information that needs to be retrieved, based on the selected template. <a href="#" className="text-[#00B8D9] hover:underline">Learn more</a>
                  </p>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <label className="text-sm font-bold text-[#4A4F59] uppercase tracking-wider">Template</label>
                      <div className="relative">
                        <select
                          value={selectedTemplate}
                          onChange={(e) => setSelectedTemplate(e.target.value)}
                          className="px-4 py-2 pr-8 border border-[#D0D5DD] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00B8D9] bg-white appearance-none"
                        >
                          {templates.map(template => (
                            <option key={template.id} value={template.id}>{template.name}</option>
                          ))}
                        </select>
                        <Edit size={14} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#98A2B3]" />
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <CheckCircle size={16} className="text-[#00B8D9]" />
                      <span className="font-semibold text-[#1A1C21]">{getTotalFields()} info total / {getRequiredFields()} required</span>
                    </div>
                  </div>
                </div>
                <div className="mb-6">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-[#4A4F59] uppercase tracking-wider">Field</span>
                    <span className="text-sm font-bold text-[#1A1C21]">Claim Status</span>
                    <HelpCircle size={14} className="text-[#98A2B3]" />
                    <span className="text-red-500">*</span>
                  </div>
                </div>
                {formData['claim-status'].conditions.map((condition) => (
                  <div key={condition.id} className="mb-6">
                    <h3 className="text-lg font-semibold text-[#1A1C21] mb-4">
                      If Claim Status is <span className="font-bold">{condition.name}</span>
                    </h3>
                    <div className="space-y-3 ml-4">
                      {condition.fields.map((field) => (
                        <div key={field.id} className="flex items-center justify-between py-2 px-4 bg-[#F7F8FA] rounded-lg">
                          <span className={`text-sm ${field.visible ? 'text-[#1A1C21]' : 'text-[#98A2B3] line-through'}`}>{field.name}</span>
                          <button
                            onClick={() => toggleFieldVisibility(condition.id, field.id)}
                            className={`p-1 rounded ${field.visible ? 'text-[#00B8D9]' : 'text-[#D0D5DD]'} hover:bg-white`}
                          >
                            {field.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="bg-white border border-[#EAECEF] rounded-xl">
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <p className="text-sm text-[#717784]">
                    All columns are required to proceed. Use the template below to prepare your data, or add calls manually.
                  </p>
                  <button onClick={handleDownloadTemplate} className="text-[#00B8D9] hover:underline text-sm font-semibold flex items-center bg-transparent border-none p-0">
                    <Download size={16} className="mr-2" />
                    Download CSV Template
                  </button>
                </div>
                <div className="mb-8">
                  <button onClick={handleAddCall} className="flex items-center px-6 py-3 border-2 border-[#00B8D9] text-[#00B8D9] rounded-lg font-semibold hover:bg-[#00B8D9] hover:text-white transition-colors">
                    <Plus size={18} className="mr-2" />
                    Add a Call
                  </button>
                </div>
                {uploadedFile && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <CheckCircle size={20} className="text-green-600" />
                        <div>
                          <p className="text-sm font-semibold text-green-800">{uploadedFile.name}</p>
                          <p className="text-xs text-green-600">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB • CSV file uploaded successfully</p>
                        </div>
                      </div>
                      <button onClick={handleRemoveFile} className="text-green-600 hover:text-green-800">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                )}
                {uploadStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">!</span>
                      </div>
                      <p className="text-sm text-red-800">Invalid file. Please upload a CSV file under 10MB.</p>
                    </div>
                  </div>
                )}
                <div
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-all duration-200 ${isDragOver ? 'border-[#00B8D9] bg-[#E0F8FC] bg-opacity-50' : 'border-[#D0D5DD] bg-[#F7F8FA]'}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <input ref={fileInputRef} type="file" accept=".csv" onChange={handleFileInputChange} className="hidden" />
                  <div className="flex flex-col items-center space-y-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${isDragOver ? 'bg-[#00A3C1]' : 'bg-[#00B8D9]'}`}>
                      <Upload size={32} className="text-white" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-[#1A1C21] mb-2">{isDragOver ? 'Drop your CSV file here' : 'Drag & drop CSV file here'}</p>
                      <p className="text-sm text-[#717784] mb-4">or click the button below to browse files</p>
                      <button onClick={handleUploadClick} className="px-8 py-3 bg-[#00B8D9] text-white rounded-lg font-semibold hover:bg-[#00A3C1] transition-colors">
                        Upload CSV
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="bg-white border border-[#EAECEF] rounded-xl">
              <div className="p-8">
                <div className="mb-8">
                  <h2 className="text-xl font-bold text-[#1A1C21] mb-2">Review & Schedule Batch</h2>
                  <p className="text-sm text-[#717784]">Review your batch configuration and schedule when to start calling.</p>
                </div>
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-[#1A1C21] mb-4">Batch Summary</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-[#717784]">Batch Title:</span>
                        <span className="text-sm font-medium text-[#1A1C21]">{batchTitle}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#717784]">Call Type:</span>
                        <span className="text-sm font-medium text-[#1A1C21]">Claims (IVR)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#717784]">Goal:</span>
                        <span className="text-sm font-medium text-[#1A1C21]">Claim Status</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#717784]">Template:</span>
                        <span className="text-sm font-medium text-[#1A1C21]">11.20 Claim Status - IVR Only Call</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-[#717784]">Total Calls:</span>
                        <span className="text-sm font-medium text-[#1A1C21]">{uploadedFile ? '3' : '0'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#717784]">Required Fields:</span>
                        <span className="text-sm font-medium text-[#1A1C21]">{getRequiredFields()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#717784]">Batch Speed:</span>
                        <span className="text-sm font-medium text-[#1A1C21]">Max</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#717784]">Status:</span>
                        <span className="text-sm font-medium text-[#1A1C21]">Ready to Schedule</span>
                      </div>
                    </div>
                  </div>
                </div>
                {uploadedFile && (
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-[#1A1C21] mb-4">Data Preview</h3>
                    <div className="bg-[#F7F8FA] border border-[#EAECEF] rounded-lg p-4">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-[#D0D5DD]">
                              <th className="text-left py-2 px-3 font-semibold text-[#4A4F59]">Phone Number</th>
                              <th className="text-left py-2 px-3 font-semibold text-[#4A4F59]">Patient Name</th>
                              <th className="text-left py-2 px-3 font-semibold text-[#4A4F59]">Claim Number</th>
                              <th className="text-left py-2 px-3 font-semibold text-[#4A4F59]">Insurance Provider</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-[#EAECEF]">
                              <td className="py-2 px-3">+15551234567</td>
                              <td className="py-2 px-3">John Doe</td>
                              <td className="py-2 px-3">CLM001</td>
                              <td className="py-2 px-3">Blue Cross Blue Shield</td>
                            </tr>
                            <tr className="border-b border-[#EAECEF]">
                              <td className="py-2 px-3">+15559876543</td>
                              <td className="py-2 px-3">Jane Smith</td>
                              <td className="py-2 px-3">CLM002</td>
                              <td className="py-2 px-3">United Healthcare</td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3">+15551111111</td>
                              <td className="py-2 px-3">Bob Johnson</td>
                              <td className="py-2 px-3">CLM003</td>
                              <td className="py-2 px-3">Aetna</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-[#1A1C21] mb-4">Scheduling Options</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-[#4A4F59] mb-2 uppercase tracking-wider">Start Date & Time</label>
                      <input type="datetime-local" className="w-full px-3 py-2 border border-[#D0D5DD] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00B8D9]" defaultValue="2026-04-02T09:00" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#4A4F59] mb-2 uppercase tracking-wider">Time Zone</label>
                      <select className="w-full px-3 py-2 border border-[#D0D5DD] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00B8D9]">
                        <option>Eastern Time (ET)</option>
                        <option>Central Time (CT)</option>
                        <option>Pacific Time (PT)</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-[#1A1C21] mb-4">Call Speed</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: 'slow', label: 'Slow', desc: '1 call/minute' },
                      { value: 'standard', label: 'Standard', desc: '2 calls/minute' },
                      { value: 'max', label: 'Max', desc: '3 calls/minute' }
                    ].map(speed => (
                      <div key={speed.value} className={`border rounded-lg p-4 cursor-pointer transition-all ${speed.value === 'max' ? 'border-[#00B8D9] bg-[#E0F8FC]' : 'border-[#D0D5DD] hover:border-[#00B8D9]'}`}>
                        <div className="flex items-center space-x-2 mb-2">
                          <input type="radio" name="speed" value={speed.value} defaultChecked={speed.value === 'max'} className="text-[#00B8D9] focus:ring-[#00B8D9]" />
                          <span className="font-semibold text-[#1A1C21]">{speed.label}</span>
                        </div>
                        <p className="text-sm text-[#717784]">{speed.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-[#1A1C21] mb-4">Validation Summary</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle size={20} className="text-green-600" />
                      <span className="text-sm text-[#1A1C21]">Batch configuration is valid</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle size={20} className="text-green-600" />
                      <span className="text-sm text-[#1A1C21]">Template is properly configured</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      {uploadedFile ? (
                        <>
                          <CheckCircle size={20} className="text-green-600" />
                          <span className="text-sm text-[#1A1C21]">Data file uploaded and validated</span>
                        </>
                      ) : (
                        <>
                          <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">!</span>
                          </div>
                          <span className="text-sm text-red-600">No data file uploaded</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle size={20} className="text-green-600" />
                      <span className="text-sm text-[#1A1C21]">Scheduling time is within business hours</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="mt-8 flex justify-between items-center">
            <button onClick={handleSaveAndClose} className="px-6 py-3 border border-[#D0D5DD] rounded-lg text-[#4A4F59] font-semibold hover:bg-[#F7F8FA] transition-colors">
              Save & Close
            </button>
            {currentStep < 3 ? (
              <button onClick={handleContinue} className="px-6 py-3 bg-[#00B8D9] text-white rounded-lg font-semibold hover:bg-[#00A3C1] transition-colors">
                Continue
              </button>
            ) : (
              <button onClick={handleScheduleBatch} className="px-6 py-3 bg-[#00B8D9] text-white rounded-lg font-semibold hover:bg-[#00A3C1] transition-colors">
                Schedule Batch
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditBatchPage;