import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import FileUpload from './components/FileUpload.jsx';
import Results from './components/Results.jsx';

function App() {
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);

  const handleUpload = (uploadedFiles) => {
    setFiles(uploadedFiles);
    setResults([]);
  };

  const analyzeFiles = () => {
    if (files.length < 2) return;
    
    setAnalyzing(true);
    
    setTimeout(() => {
      const newResults = [];
      
      for (let i = 0; i < files.length; i++) {
        for (let j = i + 1; j < files.length; j++) {
          const similarity = calculateSimilarity(files[i].content, files[j].content);
          const matches = generateMatches(files[i].content, files[j].content);
          
          newResults.push({
            id: `${i}-${j}`,
            file1: { name: files[i].name },
            file2: { name: files[j].name },
            similarity: similarity,
            matches: matches,
            analysisType: 'Text Comparison'
          });
        }
      }
      
      setResults(newResults);
      setAnalyzing(false);
    }, 2000);
  };

  // Improved similarity calculation
  const calculateSimilarity = (text1, text2) => {
    const cleanText = (text) => {
      return text.toLowerCase()
        .replace(/[^\w\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    };
    
    const clean1 = cleanText(text1);
    const clean2 = cleanText(text2);
    
    if (!clean1 || !clean2) return 0;
    
    // Get meaningful words (longer than 3 chars, not common words)
    const stopWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by'];
    const getWords = (text) => {
      return text.split(/\s+/)
        .filter(word => word.length > 3 && !stopWords.includes(word));
    };
    
    const words1 = getWords(clean1);
    const words2 = getWords(clean2);
    
    // Word similarity
    const commonWords = words1.filter(word => words2.includes(word));
    const wordScore = words1.length > 0 ? (commonWords.length / Math.max(words1.length, words2.length)) * 100 : 0;
    
    // Phrase similarity (3-word phrases)
    const getPhrases = (words) => {
      const phrases = [];
      for (let i = 0; i < words.length - 2; i++) {
        phrases.push(words.slice(i, i + 3).join(' '));
      }
      return phrases;
    };
    
    const phrases1 = getPhrases(words1);
    const phrases2 = getPhrases(words2);
    const commonPhrases = phrases1.filter(phrase => phrases2.includes(phrase));
    const phraseScore = phrases1.length > 0 ? (commonPhrases.length / Math.max(phrases1.length, phrases2.length)) * 100 : 0;
    
    // Sentence similarity
    const sentences1 = clean1.split(/[.!?]+/).filter(s => s.trim().length > 10);
    const sentences2 = clean2.split(/[.!?]+/).filter(s => s.trim().length > 10);
    
    let sentenceScore = 0;
    if (sentences1.length > 0 && sentences2.length > 0) {
      let matches = 0;
      sentences1.forEach(sent1 => {
        const sentWords1 = getWords(sent1);
        sentences2.forEach(sent2 => {
          const sentWords2 = getWords(sent2);
          const overlap = sentWords1.filter(word => sentWords2.includes(word));
          if (overlap.length / Math.max(sentWords1.length, sentWords2.length) > 0.5) {
            matches++;
          }
        });
      });
      sentenceScore = (matches / sentences1.length) * 100;
    }
    
    // Final weighted score
    const finalScore = (wordScore * 0.4) + (phraseScore * 0.4) + (sentenceScore * 0.2);
    return Math.min(100, Math.round(finalScore));
  };



  // Generate top 5 matches
  const generateMatches = (text1, text2) => {
    const sentences1 = text1.split(/[.!?]+/).filter(s => s.trim().length > 15);
    const sentences2 = text2.split(/[.!?]+/).filter(s => s.trim().length > 15);
    
    const matches = [];
    
    sentences1.forEach((sent1, i) => {
      sentences2.forEach((sent2, j) => {
        const words1 = sent1.toLowerCase().split(/\s+/).filter(w => w.length > 3);
        const words2 = sent2.toLowerCase().split(/\s+/).filter(w => w.length > 3);
        const common = words1.filter(word => words2.includes(word));
        const similarity = words1.length > 0 ? (common.length / Math.max(words1.length, words2.length)) * 100 : 0;
        
        if (similarity > 30) {
          matches.push({
            id: `${i}-${j}`,
            text1: sent1.trim(),
            text2: sent2.trim()
          });
        }
      });
    });
    
    // Return top 5 matches
    return matches.slice(0, 5);
  };

  const clearFiles = () => {
    setFiles([]);
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Plagiarism Detection System</h1>
              <p className="text-slate-600">Advanced document similarity analysis</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <FileUpload onUpload={handleUpload} files={files} />
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Analysis Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Files Uploaded:</span>
                  <span className="font-medium text-slate-900">{files.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Ready to Analyze:</span>
                  <span className={`font-medium ${files.length >= 2 ? 'text-green-600' : 'text-red-600'}`}>
                    {files.length >= 2 ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Comparisons:</span>
                  <span className="font-medium text-slate-900">
                    {files.length >= 2 ? Math.floor((files.length * (files.length - 1)) / 2) : 0}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={analyzeFiles}
                disabled={files.length < 2 || analyzing}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                {analyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <span>Check Plagiarism</span>
                )}
              </button>
              
              {files.length > 0 && (
                <button
                  onClick={clearFiles}
                  className="w-full bg-slate-200 text-slate-700 py-3 px-4 rounded-lg font-medium hover:bg-slate-300 transition-colors duration-200"
                >
                  Clear All Files
                </button>
              )}
            </div>
          </div>
        </div>

        {results.length > 0 && (
          <div className="mt-12">
            <Results results={results} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;