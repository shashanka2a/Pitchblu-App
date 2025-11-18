import { UserPlus } from 'lucide-react';

export function MyCircleView() {
  return (
    <div className="min-h-screen bg-[#0A1628] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-32 h-32 mx-auto mb-6 bg-white/5 rounded-full flex items-center justify-center">
          <UserPlus className="w-16 h-16 text-white/30" />
        </div>
        <h2 className="text-white mb-3">No circle!</h2>
        <p className="text-white/80">
          It looks like you don't have any connections yet. Start building your network 
          by connecting with other professionals.
        </p>
        <button className="mt-6 px-6 py-3 bg-[#D4AF37] text-[#0A1628] rounded-lg hover:bg-[#C4A137] transition-colors">
          Find Connections
        </button>
      </div>
    </div>
  );
}
