import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus } from 'lucide-react';
import { AddDatabase } from '../../wailsjs/go/service/DatabaseService';
import { waitForWailsRuntime } from '@/lib/wails';

export default function AddDatabaseModal({ onAddSuccess }: { onAddSuccess: () => void }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'MySQL',
    host: '127.0.0.1',
    port: 3306,
    proxyPort: 13306
  });

  const handleSubmit = async (e?: React.SyntheticEvent) => {
    if (e && e.preventDefault) e.preventDefault();
    const isReady = await waitForWailsRuntime();
    if (!isReady) {
      alert("Wails runtime not available. Cannot add database.");
      return;
    }
    try {
      const req = {
        name: formData.name,
        type: formData.type,
        host: formData.host,
        port: Number(formData.port),
        proxyPort: Number(formData.proxyPort)
      };
      await AddDatabase(req);
      setOpen(false);
      onAddSuccess();
    } catch (err) {
      alert("Failed to add database: " + err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4 mr-2" /> Add Database
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-slate-900 text-slate-50 border-slate-800 sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Target Database</DialogTitle>
          <DialogDescription className="text-slate-400">
            Configure a new target database and its local proxy port.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right text-slate-300">Name</Label>
            <Input id="name" required className="col-span-3 bg-slate-800 border-slate-700"
              value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Production MySQL" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right text-slate-300">Type</Label>
            <div className="col-span-3">
              <Select value={formData.type} onValueChange={(val) => setFormData({ ...formData, type: val })}>
                <SelectTrigger className="w-full bg-slate-800 border-slate-700 text-slate-50">
                  <SelectValue placeholder="Select DB Type" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700 text-slate-50">
                  <SelectItem value="MySQL">MySQL</SelectItem>
                  <SelectItem value="PostgreSQL">PostgreSQL</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="host" className="text-right text-slate-300">Host</Label>
            <Input id="host" required className="col-span-3 bg-slate-800 border-slate-700"
              value={formData.host} onChange={e => setFormData({ ...formData, host: e.target.value })} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="port" className="text-right text-slate-300">Port</Label>
            <Input id="port" type="number" required className="col-span-3 bg-slate-800 border-slate-700"
              value={formData.port} onChange={e => setFormData({ ...formData, port: Number(e.target.value) })} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="proxyPort" className="text-right text-slate-300">Proxy Port</Label>
            <Input id="proxyPort" type="number" required className="col-span-3 bg-slate-800 border-slate-700"
              value={formData.proxyPort} onChange={e => setFormData({ ...formData, proxyPort: Number(e.target.value) })} />
          </div>
          <DialogFooter className="mt-4">
            <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 text-white w-full">Save Changes</Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
