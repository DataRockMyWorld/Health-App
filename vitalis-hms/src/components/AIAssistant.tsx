import React, { useState } from 'react';
import { Sparkles, Brain, AlertCircle, Loader2 } from 'lucide-react';
import { getClinicalInsights } from '../services/gemini';
import { Button, Card } from './ui';
import Markdown from 'react-markdown';

export const AIAssistant = ({ patientData }: { patientData: any }) => {
  const [insights, setInsights] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await getClinicalInsights(patientData);
    setInsights(result);
    setLoading(false);
  };

  return (
    <Card className="border-emerald-200 bg-emerald-50/30">
      <div className="p-4 border-b border-emerald-100 flex items-center justify-between bg-white">
        <div className="flex items-center gap-2 text-emerald-700 font-semibold">
          <Sparkles size={18} />
          <span>Clinical AI Assistant</span>
        </div>
        <Button 
          variant="secondary" 
          size="sm" 
          onClick={handleGenerate}
          disabled={loading}
          className="h-8 text-xs"
        >
          {loading ? <Loader2 className="animate-spin" size={14} /> : <Brain size={14} />}
          {insights ? 'Refresh Insights' : 'Analyze Record'}
        </Button>
      </div>
      <div className="p-4">
        {!insights && !loading && (
          <div className="text-center py-6">
            <p className="text-slate-500 text-sm">Click analyze to get AI-powered clinical insights based on this patient's medical history.</p>
          </div>
        )}
        
        {loading && (
          <div className="flex flex-col items-center justify-center py-8 gap-3">
            <Loader2 className="animate-spin text-emerald-600" size={32} />
            <p className="text-slate-600 text-sm animate-pulse">Processing clinical data...</p>
          </div>
        )}

        {insights && !loading && (
          <div className="prose prose-sm max-w-none text-slate-700">
            <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
              <Markdown>{insights}</Markdown>
            </div>
            <div className="mt-4 flex items-start gap-2 text-[10px] text-slate-400 uppercase tracking-wider font-bold">
              <AlertCircle size={12} />
              <span>AI-Generated Content: Verify with professional medical judgment.</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
