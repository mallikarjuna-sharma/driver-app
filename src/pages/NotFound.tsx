import { useNavigate } from "react-router-dom";
import MobileLayout from "@/components/driver/MobileLayout";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout className="bg-background flex items-center justify-center">
      <div className="text-center px-6">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-bold text-muted-foreground">404</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Page Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col gap-3">
          <button onClick={() => navigate('/home')} className="btn-primary flex items-center justify-center gap-2">
            <Home className="w-5 h-5" />
            Go to Home
          </button>
          <button onClick={() => navigate(-1)} className="btn-secondary flex items-center justify-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default NotFound;
