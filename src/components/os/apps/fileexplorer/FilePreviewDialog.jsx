import React from 'react';
import { FileText } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

// Read-only preview of a text file's content.
export default function FilePreviewDialog({ file, onClose }) {
  return (
    <Dialog open={!!file} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-3xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            {file?.name}
          </DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-auto max-h-[60vh] whitespace-pre-wrap font-mono">
            {file?.content || 'No content'}
          </pre>
        </div>
      </DialogContent>
    </Dialog>
  );
}