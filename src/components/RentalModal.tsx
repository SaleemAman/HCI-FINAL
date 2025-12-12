import { X, Calendar, Upload, CheckCircle, Wrench } from 'lucide-react';
import { useState } from 'react';

interface RentalTool {
  id: number;
  name: string;
  image: string;
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  deposit: number;
  category: string;
  available: boolean;
}

interface RentalModalProps {
  isOpen: boolean;
  onClose: () => void;
  tool: RentalTool | null;
  onSubmitSuccess: () => void;
}

export function RentalModal({ isOpen, onClose, tool, onSubmitSuccess }: RentalModalProps) {
  const [rentalPeriod, setRentalPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [idDocument, setIdDocument] = useState<File | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIdDocument(e.target.files[0]);
    }
  };

  const calculateRentalCost = () => {
    if (!tool) return 0;
    
    if (rentalPeriod === 'daily') return tool.dailyRate;
    if (rentalPeriod === 'weekly') return tool.weeklyRate;
    return tool.monthlyRate;
  };

  const handleSubmitRental = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!tool || !startDate || !fullName || !email || !phone || !idDocument) {
      alert('Please fill in all required fields and upload your ID document');
      return;
    }

    // Reset form
    setStartDate('');
    setEndDate('');
    setIdDocument(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setRentalPeriod('daily');
    
    onSubmitSuccess();
    onClose();
  };

  const today = new Date().toISOString().split('T')[0];

  if (!isOpen || !tool) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="bg-red-100 p-2 rounded-lg">
              <Wrench className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-xl text-gray-900">Rental Details</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Selected Tool Info */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-4 mb-6 border border-red-100">
            <div className="flex items-center gap-4">
              <img
                src={tool.image}
                alt={tool.name}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <p className="text-xs text-gray-500 mb-1">{tool.category}</p>
                <h3 className="text-lg text-gray-900 mb-2">{tool.name}</h3>
                <div className="flex gap-4 text-xs text-gray-600">
                  <span>Daily: ${tool.dailyRate}</span>
                  <span>Weekly: ${tool.weeklyRate}</span>
                  <span>Monthly: ${tool.monthlyRate}</span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmitRental} className="space-y-4">
            {/* Rental Period */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">Rental Period *</label>
              <div className="grid grid-cols-3 gap-3">
                {(['daily', 'weekly', 'monthly'] as const).map((period) => (
                  <button
                    key={period}
                    type="button"
                    onClick={() => setRentalPeriod(period)}
                    className={`py-3 px-4 rounded-lg text-sm capitalize transition-all ${
                      rentalPeriod === period
                        ? 'bg-red-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Start Date *
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => {
                    setStartDate(e.target.value);
                    if (endDate && endDate < e.target.value) {
                      setEndDate('');
                    }
                  }}
                  min={today}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-red-600 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  End Date (Optional)
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate || today}
                  disabled={!startDate}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-red-600 disabled:bg-gray-100 disabled:cursor-not-allowed text-sm"
                />
              </div>
            </div>

            {/* Personal Information */}
            <div className="border-t pt-4">
              <h3 className="text-sm text-gray-700 mb-3">Personal Information</h3>
              
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-red-600 text-sm"
                />
                
                <input
                  type="email"
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-red-600 text-sm"
                />
                
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-red-600 text-sm"
                />
              </div>
            </div>

            {/* ID Document Upload */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">
                <Upload className="w-4 h-4 inline mr-1" />
                Upload ID Document *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-red-600 transition-all cursor-pointer">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileUpload}
                  required
                  className="hidden"
                  id="id-upload"
                />
                <label htmlFor="id-upload" className="cursor-pointer">
                  {idDocument ? (
                    <div className="text-green-600">
                      <CheckCircle className="w-10 h-10 mx-auto mb-2" />
                      <p className="text-sm font-medium">{idDocument.name}</p>
                      <p className="text-xs text-gray-500 mt-1">Click to change</p>
                    </div>
                  ) : (
                    <div className="text-gray-500">
                      <Upload className="w-10 h-10 mx-auto mb-2" />
                      <p className="text-sm font-medium">Click to upload</p>
                      <p className="text-xs mt-1">Driver's License, Passport, or ID Card</p>
                      <p className="text-xs text-gray-400 mt-1">JPG, PNG, or PDF (Max 5MB)</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Cost Summary */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Rental Cost ({rentalPeriod}):</span>
                <span className="text-gray-900 font-medium">${calculateRentalCost()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Security Deposit:</span>
                <span className="text-gray-900 font-medium">${tool.deposit}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-300">
                <span className="text-base text-gray-900 font-semibold">Total Due:</span>
                <span className="text-xl text-red-600 font-bold">${calculateRentalCost() + tool.deposit}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">* Security deposit refunded upon return in good condition</p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg transition-all text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg transition-all text-sm font-medium shadow-lg hover:shadow-xl btn-hover-lift"
              >
                Submit Rental Request
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center pt-2">
              By submitting, you agree to our <a href="#" className="text-red-600 hover:underline">rental terms and conditions</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
