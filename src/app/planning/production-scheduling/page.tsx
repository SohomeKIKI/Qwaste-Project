"use client";

import React, { useState } from "react";
import { useMasterData } from "@/lib/context/MasterDataContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

export default function ProductionSchedulingPage() {
  const { schedules, setSchedules, operations, opContents, machineTypes, machines, departments, users } = useMasterData();

  const [openDialog, setOpenDialog] = useState(false);
  type FormDataState = Record<string, string | number>;
  const [formData, setFormData] = useState<FormDataState>({});

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const saveSchedule = () => {
    setSchedules([
      ...schedules, 
      { 
        id: Date.now().toString(), 
        operationId: formData.operationId as string, 
        contentId: formData.contentId as string, 
        quantity: formData.quantity as number,
        machineTypeId: formData.machineTypeId as string,
        machineId: formData.machineId as string,
        startDate: formData.startDate as string,
        targetDays: formData.targetDays as number,
        deadline: formData.deadline as string,
        departmentId: formData.departmentId as string,
        userId: formData.userId as string,
        status: formData.status as string || 'To-Do'
      }
    ]);
    setOpenDialog(false);
    setFormData({});
  };

  const getName = (list: { id: string; name: string }[], id: string) => list.find(item => item.id === id)?.name || id;
  const getUserName = (id: string) => users.find(u => u.id === id)?.fullName || id;

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Done': return 'text-green-600 bg-green-50';
      case 'In Progress': return 'text-blue-600 bg-blue-50';
      case 'Delay': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-8xl mx-auto min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col gap-2 border-b pb-4">
        <h1 className="text-2xl font-bold text-[#1e3a8a]">Production Scheduling</h1>
        <p className="text-gray-500 text-sm">Assign, track, and manage production schedules dynamically.</p>
      </div>

      <div className="bg-white p-6 rounded-lg border shadow-sm">
        <div className="flex justify-between items-center mb-6 border-b pb-2">
          <h2 className="text-lg font-semibold text-gray-800">Schedule Board (Spreadsheet View)</h2>
          <Dialog open={openDialog} onOpenChange={(open) => { setOpenDialog(open); if (!open) setFormData({}); }}>
            <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4"/> Add Task</Button></DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader><DialogTitle>Create Schedule Task</DialogTitle></DialogHeader>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-4">
                
                <div className="space-y-2"><label className="text-sm font-medium">Operation</label>
                  <Select onValueChange={(val) => val && handleInputChange('operationId', val as string)}>
                    <SelectTrigger><SelectValue placeholder="Select Operation" /></SelectTrigger>
                    <SelectContent>{operations.map(o => <SelectItem key={o.id} value={o.id}>{o.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2"><label className="text-sm font-medium">Content List</label>
                  <Select onValueChange={(val) => val && handleInputChange('contentId', val as string)}>
                    <SelectTrigger><SelectValue placeholder="Select Content" /></SelectTrigger>
                    <SelectContent>{opContents.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>

                <div className="space-y-2"><label className="text-sm font-medium">Quantity</label><Input type="number" onChange={(e) => handleInputChange('quantity', Number(e.target.value))} /></div>

                <div className="space-y-2"><label className="text-sm font-medium">Machine Type</label>
                  <Select onValueChange={(val) => val && handleInputChange('machineTypeId', val as string)}>
                    <SelectTrigger><SelectValue placeholder="Select Machine Type" /></SelectTrigger>
                    <SelectContent>{machineTypes.map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>

                <div className="space-y-2"><label className="text-sm font-medium">Machine</label>
                  <Select onValueChange={(val) => val && handleInputChange('machineId', val as string)}>
                    <SelectTrigger><SelectValue placeholder="Select Machine" /></SelectTrigger>
                    <SelectContent>{machines.map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>

                <div className="space-y-2"><label className="text-sm font-medium">Start Date</label><Input type="date" onChange={(e) => handleInputChange('startDate', e.target.value)} /></div>
                <div className="space-y-2"><label className="text-sm font-medium">Target (Days)</label><Input type="number" onChange={(e) => handleInputChange('targetDays', Number(e.target.value))} /></div>
                <div className="space-y-2"><label className="text-sm font-medium">Deadline</label><Input type="date" onChange={(e) => handleInputChange('deadline', e.target.value)} /></div>

                <div className="space-y-2"><label className="text-sm font-medium">Department</label>
                  <Select onValueChange={(val) => val && handleInputChange('departmentId', val as string)}>
                    <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                    <SelectContent>{departments.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>

                <div className="space-y-2"><label className="text-sm font-medium">User</label>
                  <Select onValueChange={(val) => val && handleInputChange('userId', val as string)}>
                    <SelectTrigger><SelectValue placeholder="Select User" /></SelectTrigger>
                    <SelectContent>{users.map(u => <SelectItem key={u.id} value={u.id}>{u.fullName}</SelectItem>)}</SelectContent>
                  </Select>
                </div>

                <div className="space-y-2"><label className="text-sm font-medium">Status</label>
                  <Select onValueChange={(val) => val && handleInputChange('status', val as string)} defaultValue="To-Do">
                    <SelectTrigger><SelectValue placeholder="Select Status" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="To-Do">To-Do</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Done">Done</SelectItem>
                      <SelectItem value="Delay">Delay</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

              </div>
              <DialogFooter><Button onClick={saveSchedule} className="bg-[#1e3a8a]">Save Task</Button></DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <div className="overflow-x-auto">
          <Table className="min-w-max">
            <TableHeader><TableRow>
              <TableHead>Operation</TableHead>
              <TableHead>Content</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead>Machine Type</TableHead>
              <TableHead>Machine</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>Target Days</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Status</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {schedules.length === 0 ? <TableRow><TableCell colSpan={11} className="text-center text-gray-500">No scheduled tasks found.</TableCell></TableRow> :
              schedules.map(task => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{getName(operations, task.operationId)}</TableCell>
                  <TableCell>{getName(opContents, task.contentId)}</TableCell>
                  <TableCell>{task.quantity}</TableCell>
                  <TableCell>{getName(machineTypes, task.machineTypeId)}</TableCell>
                  <TableCell>{getName(machines, task.machineId)}</TableCell>
                  <TableCell>{task.startDate}</TableCell>
                  <TableCell>{task.targetDays}</TableCell>
                  <TableCell>{task.deadline}</TableCell>
                  <TableCell>{getName(departments, task.departmentId)}</TableCell>
                  <TableCell>{getUserName(task.userId)}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
