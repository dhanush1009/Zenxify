import React from 'react';
import { Sparkles } from 'lucide-react';
import { Badge } from '../common/Badge';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-surface-border pt-16 pb-12 text-surface-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-md shadow-violet-500/25">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-surface-text">
                Zenxify<span className="text-violet-600">.ai</span>
              </span>
            </a>
            <p className="text-xs text-surface-muted max-w-sm leading-relaxed">
              The next-generation AI video editing workspace. Combining neural generation, multi-track timeline editing, and real-time team collaboration.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <Badge variant="emerald" size="sm" dot>
                All Neural Systems Operational
              </Badge>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-surface-text mb-4">
              Product
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#editor-showcase" className="hover:text-violet-600 transition-colors">AI Video Editor</a></li>
              <li><a href="#creation-modes" className="hover:text-violet-600 transition-colors">Text to Video</a></li>
              <li><a href="#creation-modes" className="hover:text-violet-600 transition-colors">AI Avatar Studio</a></li>
              <li><a href="#features" className="hover:text-violet-600 transition-colors">Auto Subtitles & Captions</a></li>
              <li><a href="#templates" className="hover:text-violet-600 transition-colors">Viral Templates</a></li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-surface-text mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#" className="hover:text-violet-600 transition-colors">Creator Blog</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Video Academy & Tutorials</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">API & Neural Documentation</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Discord Community</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-surface-text mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#" className="hover:text-violet-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Careers <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-bold ml-1">We're hiring</span></a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Brand Assets</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-violet-600 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & Socials */}
        <div className="pt-8 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 Zenxify AI Inc. All rights reserved. Built for modern video teams.</p>
          <div className="flex items-center gap-4 text-surface-muted">
            <a href="#" className="hover:text-violet-600 transition-colors" aria-label="X (Twitter)">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" className="hover:text-violet-600 transition-colors" aria-label="YouTube">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="#" className="hover:text-violet-600 transition-colors" aria-label="GitHub">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href="#" className="hover:text-violet-600 transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
