/**
 * Document Upload — upload with live AI classification feedback.
 * This is where the "organisational AI" first shows its value.
 */

import React, { useState, useRef } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { api } from '@/lib/api';
import brandingConfig from '@config/branding.json';

interface ClassificationPreview {
  documentType: string;
  confidence: number;
  suggestedTags: string[];
  summary: string;
  requiresAcknowledgement: boolean;
}

export function DocumentUploadPage() {
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [classification, setClassification] = useState<ClassificationPreview | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState('');

  const handleFile = (f: File) => {
    setFile(f);
    setClassification(null);
    // In production, you could send the file for preview classification here
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      // TODO: Call actual upload endpoint
      // const result = await api.upload('/documents/upload', file, { teamId: selectedTeam });
      // setClassification(result.classification);

      // Simulated classification response
      setTimeout(() => {
        setClassification({
          documentType: 'policy',
          confidence: 0.89,
          suggestedTags: ['governance', 'membership', 'fees'],
          summary: 'This document outlines the membership fee structure and payment terms for the 2026 season.',
          requiresAcknowledgement: true,
        });
        setUploading(false);
      }, 2000);
    } catch (err) {
      console.error('Upload failed:', err);
      setUploading(false);
    }
  };

  return (
    <div style={{ maxWidth: '720px' }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 0.5rem', color: '#1a202c' }}>
        Upload Document
      </h2>
      <p style={{ color: '#718096', margin: '0 0 1.5rem', fontSize: '0.9375rem' }}>
        Upload a document and the system will automatically classify it, generate a summary, and create role-specific briefings.
      </p>

      {/* Team selector */}
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#4a5568', marginBottom: '0.375rem' }}>
          Team / Group
        </label>
        <select
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          style={{
            width: '100%',
            padding: '0.5rem 0.75rem',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            fontSize: '0.875rem',
            background: '#fff',
          }}
        >
          <option value="">Organisation-wide</option>
          <option value="team-a">Team A</option>
          <option value="team-b">Team B</option>
          {/* TODO: Populate from API */}
        </select>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        style={{
          border: `2px dashed ${dragActive ? brandingConfig.accentColor : '#cbd5e0'}`,
          borderRadius: '12px',
          padding: '3rem 2rem',
          textAlign: 'center',
          cursor: 'pointer',
          background: dragActive ? '#ebf8ff' : '#fafbfc',
          transition: 'all 0.15s ease',
          marginBottom: '1rem',
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          style={{ display: 'none' }}
          accept=".pdf,.docx,.doc,.txt,.xlsx,.pptx"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
        <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>📄</div>
        {file ? (
          <div>
            <p style={{ fontWeight: 600, color: '#1a202c', margin: '0 0 0.25rem' }}>{file.name}</p>
            <p style={{ color: '#718096', fontSize: '0.8125rem', margin: 0 }}>
              {(file.size / 1024).toFixed(1)} KB — Click to change
            </p>
          </div>
        ) : (
          <div>
            <p style={{ fontWeight: 600, color: '#4a5568', margin: '0 0 0.25rem' }}>
              Drop a file here or click to browse
            </p>
            <p style={{ color: '#a0aec0', fontSize: '0.8125rem', margin: 0 }}>
              PDF, Word, Excel, PowerPoint, or plain text
            </p>
          </div>
        )}
      </div>

      {/* Upload button */}
      {file && !classification && (
        <button
          onClick={handleUpload}
          disabled={uploading}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: uploading ? '#a0aec0' : brandingConfig.primaryColor,
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '0.9375rem',
            fontWeight: 600,
            cursor: uploading ? 'not-allowed' : 'pointer',
            marginBottom: '1.5rem',
          }}
        >
          {uploading ? 'Analysing document...' : 'Upload & Classify'}
        </button>
      )}

      {/* Classification result */}
      {classification && (
        <div style={{
          background: '#fff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '1.5rem',
          marginTop: '1rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.25rem' }}>✅</span>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#1a202c' }}>
              Document Classified
            </h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#718096', marginBottom: '0.25rem' }}>Type</div>
              <div style={{
                display: 'inline-block',
                padding: '0.25rem 0.75rem',
                background: '#ebf8ff',
                color: '#2b6cb0',
                borderRadius: '999px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                textTransform: 'capitalize',
              }}>
                {classification.documentType}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#718096', marginBottom: '0.25rem' }}>Confidence</div>
              <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#1a202c' }}>
                {Math.round(classification.confidence * 100)}%
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.75rem', color: '#718096', marginBottom: '0.25rem' }}>Summary</div>
            <p style={{ margin: 0, fontSize: '0.875rem', color: '#4a5568', lineHeight: 1.6 }}>
              {classification.summary}
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.75rem', color: '#718096', marginBottom: '0.375rem' }}>Suggested Tags</div>
            <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
              {classification.suggestedTags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '0.125rem 0.625rem',
                    background: '#f0f4f8',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    color: '#4a5568',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {classification.requiresAcknowledgement && (
            <div style={{
              background: '#fffbeb',
              border: '1px solid #fbbf24',
              borderRadius: '8px',
              padding: '0.75rem 1rem',
              fontSize: '0.8125rem',
              color: '#92400e',
            }}>
              ⚠️ This document may require acknowledgement from members. You can configure this after saving.
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button style={{
              flex: 1,
              padding: '0.625rem',
              background: brandingConfig.primaryColor,
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}>
              Save to Library
            </button>
            <button style={{
              padding: '0.625rem 1.25rem',
              background: '#fff',
              color: '#4a5568',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              fontSize: '0.875rem',
              cursor: 'pointer',
            }}>
              Edit Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
