import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { CheckCircle, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/hooks/useAuth";
import PersonalInfo from "./setup/PersonalInfo";
import IdentityVerification from "./setup/IdentityVerification";
import LicensesCredentials from "./setup/LicensesCredentials";
import ProjectGallery from "./setup/ProjectGallery";
import BuildPreferences from "./setup/BuildPreferences";
import ProfilePreview from "./setup/ProfilePreview";
import ProgressTracker from "./setup/ProgressTracker";
import NavigationButtons from "./setup/NavigationButtons";

interface PortfolioSetupProps {
  onExit: () => void;
}

const PortfolioSetup = ({ onExit }: PortfolioSetupProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [formData, setFormData] = useState({
    personal: {},
    identity: {},
    credentials: {},
    projects: [],
    preferences: {}
  });
  const navigate = useNavigate();
  const { user } = useAuth();

  // Check email verification on component mount
  useEffect(() => {
    if (user && !user.email_verified) {
      navigate('/verify-email');
    }
  }, [user, navigate]);

  const handleStepComplete = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handleStepBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateFormData = (section: string, data: unknown) => {
    setFormData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const handleGoToDashboard = () => {
    navigate('/developer-dashboard');
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div>
            <PersonalInfo 
              data={formData.personal} 
              onChange={(data) => updateFormData('personal', data)} 
            />
            <NavigationButtons 
              currentStep={currentStep}
              totalSteps={6}
              onNext={handleStepComplete}
              onPrev={handleStepBack}
              canContinue={true}
            />
          </div>
        );
      case 2:
        return (
          <div>
            <IdentityVerification 
              data={formData.identity} 
              onChange={(data) => updateFormData('identity', data)} 
            />
            <NavigationButtons 
              currentStep={currentStep}
              totalSteps={6}
              onNext={handleStepComplete}
              onPrev={handleStepBack}
              canContinue={true}
            />
          </div>
        );
      case 3:
        return (
          <div>
            <LicensesCredentials 
              data={formData.credentials} 
              onChange={(data) => updateFormData('credentials', data)} 
            />
            <NavigationButtons 
              currentStep={currentStep}
              totalSteps={6}
              onNext={handleStepComplete}
              onPrev={handleStepBack}
              canContinue={true}
            />
          </div>
        );
      case 4:
        return (
          <div>
            <ProjectGallery 
              data={formData.projects} 
              onChange={(data) => updateFormData('projects', data)} 
            />
            <NavigationButtons 
              currentStep={currentStep}
              totalSteps={6}
              onNext={handleStepComplete}
              onPrev={handleStepBack}
              canContinue={true}
            />
          </div>
        );
      case 5:
        return (
          <div>
            <BuildPreferences 
              data={formData.preferences} 
              onChange={(data) => updateFormData('preferences', data)} 
            />
            <NavigationButtons 
              currentStep={currentStep}
              totalSteps={6}
              onNext={handleStepComplete}
              onPrev={handleStepBack}
              canContinue={true}
            />
          </div>
        );
      case 6:
        return (
          <div>
            <ProfilePreview formData={formData} />
            <NavigationButtons 
              currentStep={currentStep}
              totalSteps={6}
              onNext={handleStepComplete}
              onPrev={handleStepBack}
              canContinue={true}
            />
          </div>
        );
      default:
        return (
          <div>
            <PersonalInfo 
              data={formData.personal} 
              onChange={(data) => updateFormData('personal', data)} 
            />
            <NavigationButtons 
              currentStep={currentStep}
              totalSteps={6}
              onNext={handleStepComplete}
              onPrev={handleStepBack}
              canContinue={true}
            />
          </div>
        );
    }
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Profile Setup Complete!
          </h1>
          
          <p className="text-gray-600 mb-8">
            Welcome to BuildTrust Africa! Your developer profile is now live and ready to receive project requests from diaspora clients.
          </p>
          
          <div className="space-y-4">
            <Button 
              onClick={handleGoToDashboard}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              Go to Developer Dashboard
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="w-full"
            >
              Return to Homepage
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">BT</span>
              </div>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold text-gray-900 truncate">BuildTrust Africa</h1>
                <p className="text-xs sm:text-sm text-gray-500">Developer Profile Setup</p>
              </div>
            </div>
            <Button variant="ghost" onClick={onExit} className="flex-shrink-0">
              <span className="hidden sm:inline">Exit Setup</span>
              <span className="sm:hidden">Exit</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Progress Tracker */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <ProgressTracker currentStep={currentStep} totalSteps={6} />
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10">
            {renderCurrentStep()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSetup;
