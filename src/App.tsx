import { useState } from 'react';
import { Company, Keyword, Result, Platform, Status } from './types';

// Utility function to generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Utility function to generate random results for a keyword
const generateRandomResults = (keywordId: string, companyId: string): Result[] => {
  const platforms: Platform[] = ['ChatGPT', 'Perplexity', 'Gemini'];
  const statuses: Status[] = ['mentioned', 'not mentioned', 'cited'];

  return platforms.map(platform => ({
    keywordId,
    companyId,
    platform,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    lastUpdated: new Date()
  }));
};

function App() {
  // State management for companies, keywords, and results
  const [companies, setCompanies] = useState<Company[]>([]);
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [results, setResults] = useState<Result[]>([]);

  // Form state for adding/editing companies and keywords
  const [companyName, setCompanyName] = useState('');
  const [editingCompanyId, setEditingCompanyId] = useState<string | null>(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [keywordText, setKeywordText] = useState('');

  // ===== COMPANY MANAGEMENT FUNCTIONS =====

  const addCompany = () => {
    if (!companyName.trim()) return;

    const newCompany: Company = {
      id: generateId(),
      name: companyName
    };

    setCompanies([...companies, newCompany]);
    setCompanyName('');
  };

  const updateCompany = () => {
    if (!companyName.trim() || !editingCompanyId) return;

    setCompanies(companies.map(c =>
      c.id === editingCompanyId ? { ...c, name: companyName } : c
    ));
    setCompanyName('');
    setEditingCompanyId(null);
  };

  const deleteCompany = (id: string) => {
    setCompanies(companies.filter(c => c.id !== id));
    // Also delete related keywords and results
    const relatedKeywordIds = keywords.filter(k => k.companyId === id).map(k => k.id);
    setKeywords(keywords.filter(k => k.companyId !== id));
    setResults(results.filter(r => !relatedKeywordIds.includes(r.keywordId)));
    if (selectedCompanyId === id) setSelectedCompanyId(null);
  };

  const startEditCompany = (company: Company) => {
    setEditingCompanyId(company.id);
    setCompanyName(company.name);
  };

  const cancelEditCompany = () => {
    setEditingCompanyId(null);
    setCompanyName('');
  };

  // ===== KEYWORD MANAGEMENT FUNCTIONS =====

  const addKeyword = () => {
    if (!keywordText.trim() || !selectedCompanyId) return;

    const newKeyword: Keyword = {
      id: generateId(),
      companyId: selectedCompanyId,
      keyword: keywordText
    };

    setKeywords([...keywords, newKeyword]);

    // Generate initial random results for this keyword
    const newResults = generateRandomResults(newKeyword.id, selectedCompanyId);
    setResults([...results, ...newResults]);

    setKeywordText('');
  };

  const deleteKeyword = (id: string) => {
    setKeywords(keywords.filter(k => k.id !== id));
    setResults(results.filter(r => r.keywordId !== id));
  };

  // ===== REFRESH RESULTS FUNCTION =====

  const refreshResults = () => {
    const newResults: Result[] = [];

    keywords.forEach(keyword => {
      const randomResults = generateRandomResults(keyword.id, keyword.companyId);
      newResults.push(...randomResults);
    });

    setResults(newResults);
  };

  // ===== CALCULATE METRICS =====

  const totalCompanies = companies.length;
  const totalKeywords = keywords.length;

  const getCompanyVisibility = (companyId: string): number => {
    const companyKeywordIds = keywords.filter(k => k.companyId === companyId).map(k => k.id);
    const companyResults = results.filter(r => companyKeywordIds.includes(r.keywordId));

    if (companyResults.length === 0) return 0;

    const mentionedOrCited = companyResults.filter(r =>
      r.status === 'mentioned' || r.status === 'cited'
    ).length;

    return Math.round((mentionedOrCited / companyResults.length) * 100);
  };

  // ===== STYLING =====

  const styles = {
    container: {
      fontFamily: 'Arial, sans-serif',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#f5f5f5'
    },
    header: {
      backgroundColor: '#2c3e50',
      color: 'white',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px'
    },
    section: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    sectionTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#2c3e50'
    },
    input: {
      padding: '8px 12px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      marginRight: '10px',
      fontSize: '14px'
    },
    button: {
      padding: '8px 16px',
      backgroundColor: '#3498db',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      marginRight: '5px'
    },
    buttonDanger: {
      padding: '6px 12px',
      backgroundColor: '#e74c3c',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '12px',
      marginLeft: '5px'
    },
    buttonSecondary: {
      padding: '8px 16px',
      backgroundColor: '#95a5a6',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      marginRight: '5px'
    },
    buttonSuccess: {
      padding: '8px 16px',
      backgroundColor: '#27ae60',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      marginRight: '5px'
    },
    card: {
      backgroundColor: '#ecf0f1',
      padding: '15px',
      borderRadius: '6px',
      marginBottom: '10px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    cardActive: {
      backgroundColor: '#d5e8f7',
      padding: '15px',
      borderRadius: '6px',
      marginBottom: '10px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      border: '2px solid #3498db'
    },
    metricsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '15px',
      marginBottom: '20px'
    },
    metricCard: {
      backgroundColor: '#3498db',
      color: 'white',
      padding: '20px',
      borderRadius: '8px',
      textAlign: 'center' as const
    },
    metricValue: {
      fontSize: '36px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    metricLabel: {
      fontSize: '14px',
      opacity: 0.9
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse' as const,
      marginTop: '15px'
    },
    th: {
      backgroundColor: '#34495e',
      color: 'white',
      padding: '12px',
      textAlign: 'left' as const,
      fontSize: '14px'
    },
    td: {
      padding: '10px 12px',
      borderBottom: '1px solid #ddd',
      fontSize: '14px'
    },
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: 'bold',
      display: 'inline-block',
      marginRight: '5px'
    }
  };

  // Get status badge color
  const getStatusColor = (status: Status) => {
    switch (status) {
      case 'mentioned': return { backgroundColor: '#f39c12', color: 'white' };
      case 'cited': return { backgroundColor: '#27ae60', color: 'white' };
      case 'not mentioned': return { backgroundColor: '#95a5a6', color: 'white' };
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={{ margin: 0 }}>AI SEO CRM MVP Dashboard</h1>
        <p style={{ margin: '5px 0 0 0', opacity: 0.9 }}>
          Track your company mentions across AI platforms
        </p>
      </div>

      {/* Dashboard Metrics */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>Dashboard Overview</div>
        <div style={styles.metricsContainer}>
          <div style={styles.metricCard}>
            <div style={styles.metricValue}>{totalCompanies}</div>
            <div style={styles.metricLabel}>Total Companies</div>
          </div>
          <div style={styles.metricCard}>
            <div style={styles.metricValue}>{totalKeywords}</div>
            <div style={styles.metricLabel}>Total Keywords</div>
          </div>
          <div style={{ ...styles.metricCard, backgroundColor: '#27ae60' }}>
            <div style={styles.metricValue}>
              {companies.length > 0
                ? Math.round(companies.reduce((sum, c) => sum + getCompanyVisibility(c.id), 0) / companies.length)
                : 0}%
            </div>
            <div style={styles.metricLabel}>Avg Visibility</div>
          </div>
        </div>
        <button
          style={{ ...styles.button, backgroundColor: '#e67e22', fontSize: '16px', padding: '12px 24px' }}
          onClick={refreshResults}
        >
          🔄 Refresh All Results
        </button>
      </div>

      {/* Company Management */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>Company Management</div>
        <div style={{ marginBottom: '15px' }}>
          <input
            type="text"
            placeholder="Company name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            style={styles.input}
            onKeyPress={(e) => e.key === 'Enter' && (editingCompanyId ? updateCompany() : addCompany())}
          />
          {editingCompanyId ? (
            <>
              <button style={styles.buttonSuccess} onClick={updateCompany}>
                Update Company
              </button>
              <button style={styles.buttonSecondary} onClick={cancelEditCompany}>
                Cancel
              </button>
            </>
          ) : (
            <button style={styles.button} onClick={addCompany}>
              Add Company
            </button>
          )}
        </div>

        {companies.length === 0 ? (
          <p style={{ color: '#7f8c8d', fontStyle: 'italic' }}>
            No companies yet. Add your first company to get started!
          </p>
        ) : (
          companies.map(company => (
            <div
              key={company.id}
              style={selectedCompanyId === company.id ? styles.cardActive : styles.card}
            >
              <div>
                <strong>{company.name}</strong>
                <span style={{ marginLeft: '15px', color: '#7f8c8d', fontSize: '12px' }}>
                  {keywords.filter(k => k.companyId === company.id).length} keywords
                </span>
                <span style={{ marginLeft: '15px', color: '#27ae60', fontSize: '12px', fontWeight: 'bold' }}>
                  Visibility: {getCompanyVisibility(company.id)}%
                </span>
              </div>
              <div>
                <button
                  style={styles.button}
                  onClick={() => setSelectedCompanyId(company.id)}
                >
                  Select
                </button>
                <button
                  style={styles.buttonSecondary}
                  onClick={() => startEditCompany(company)}
                >
                  Edit
                </button>
                <button
                  style={styles.buttonDanger}
                  onClick={() => deleteCompany(company.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Keyword Management */}
      {selectedCompanyId && (
        <div style={styles.section}>
          <div style={styles.sectionTitle}>
            Keywords for {companies.find(c => c.id === selectedCompanyId)?.name}
          </div>
          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              placeholder="Enter keyword or phrase"
              value={keywordText}
              onChange={(e) => setKeywordText(e.target.value)}
              style={styles.input}
              onKeyPress={(e) => e.key === 'Enter' && addKeyword()}
            />
            <button style={styles.button} onClick={addKeyword}>
              Add Keyword
            </button>
          </div>

          {keywords.filter(k => k.companyId === selectedCompanyId).length === 0 ? (
            <p style={{ color: '#7f8c8d', fontStyle: 'italic' }}>
              No keywords yet. Add keywords to track for this company.
            </p>
          ) : (
            keywords
              .filter(k => k.companyId === selectedCompanyId)
              .map(keyword => (
                <div key={keyword.id} style={styles.card}>
                  <div>
                    <strong>{keyword.keyword}</strong>
                  </div>
                  <button
                    style={styles.buttonDanger}
                    onClick={() => deleteKeyword(keyword.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
          )}
        </div>
      )}

      {/* Results Table */}
      {keywords.length > 0 && (
        <div style={styles.section}>
          <div style={styles.sectionTitle}>Search Visibility Results</div>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Company</th>
                <th style={styles.th}>Keyword</th>
                <th style={styles.th}>ChatGPT</th>
                <th style={styles.th}>Perplexity</th>
                <th style={styles.th}>Gemini</th>
                <th style={styles.th}>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {keywords.map(keyword => {
                const company = companies.find(c => c.id === keyword.companyId);
                const keywordResults = results.filter(r => r.keywordId === keyword.id);
                const chatGPTResult = keywordResults.find(r => r.platform === 'ChatGPT');
                const perplexityResult = keywordResults.find(r => r.platform === 'Perplexity');
                const geminiResult = keywordResults.find(r => r.platform === 'Gemini');

                return (
                  <tr key={keyword.id}>
                    <td style={styles.td}>{company?.name}</td>
                    <td style={styles.td}>{keyword.keyword}</td>
                    <td style={styles.td}>
                      {chatGPTResult && (
                        <span style={{ ...styles.statusBadge, ...getStatusColor(chatGPTResult.status) }}>
                          {chatGPTResult.status}
                        </span>
                      )}
                    </td>
                    <td style={styles.td}>
                      {perplexityResult && (
                        <span style={{ ...styles.statusBadge, ...getStatusColor(perplexityResult.status) }}>
                          {perplexityResult.status}
                        </span>
                      )}
                    </td>
                    <td style={styles.td}>
                      {geminiResult && (
                        <span style={{ ...styles.statusBadge, ...getStatusColor(geminiResult.status) }}>
                          {geminiResult.status}
                        </span>
                      )}
                    </td>
                    <td style={styles.td}>
                      {keywordResults[0] && (
                        <span style={{ fontSize: '12px', color: '#7f8c8d' }}>
                          {keywordResults[0].lastUpdated.toLocaleTimeString()}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Instructions */}
      {companies.length === 0 && (
        <div style={styles.section}>
          <div style={styles.sectionTitle}>Getting Started</div>
          <ol style={{ color: '#34495e', lineHeight: '1.8' }}>
            <li>Add your first company using the form above</li>
            <li>Select the company and add keywords to track</li>
            <li>View simulated search visibility results across AI platforms</li>
            <li>Click "Refresh All Results" to regenerate random statuses</li>
            <li>Track which keywords are mentioned, cited, or not mentioned</li>
          </ol>
          <p style={{ color: '#e74c3c', fontWeight: 'bold', marginTop: '15px' }}>
            Note: All data is stored in memory. Refreshing the browser will clear all data.
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
