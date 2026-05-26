"use client";

import React, { useState } from "react";
import { useMasterData } from "@/lib/context/MasterDataContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertCircle, Clock } from "lucide-react";

export default function ErrorLoggingPage() {
  const { machines, errorMasters, errorLogs, setErrorLogs } = useMasterData();
  
  const [machineId, setMachineId] = useState("");
  const [errorId, setErrorId] = useState("");
  const [reason, setReason] = useState("");
  const [detail, setDetail] = useState("");

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!machineId || !errorId) return;

    const newLog = {
      id: Date.now().toString(),
      machineId,
      errorId,
      timestamp: new Date().toLocaleString(),
      reason,
      detail
    };

    setErrorLogs([newLog, ...errorLogs]);
    
    // Reset form
    setMachineId("");
    setErrorId("");
    setReason("");
    setDetail("");
  };

  const getMachineName = (id: string) => machines.find(m => m.id === id)?.name || id;
  const getErrorMaster = (id: string) => errorMasters.find(e => e.id === id);

  return (
    <div className="flex flex-col gap-6 max-w-8xl mx-auto min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col gap-2 border-b pb-4">
        <h1 className="text-2xl font-bold text-red-700 flex items-center gap-2">
          <AlertCircle className="h-6 w-6" />
          Operator Error Logging Station
        </h1>
        <p className="text-gray-500 text-sm">Quickly report machine stoppages or unexpected malfunctions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Logging Form */}
        <Card className="md:col-span-1 border-red-200 shadow-md">
          <CardHeader className="bg-red-50 border-b border-red-100 rounded-t-lg">
            <CardTitle className="text-red-800">Report Incident</CardTitle>
            <CardDescription className="text-red-600/80">Submit a real-time error log.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleLogSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Machine</label>
                <Select value={machineId} onValueChange={(val) => val && setMachineId(val)} required>
                  <SelectTrigger><SelectValue placeholder="Select Machine" /></SelectTrigger>
                  <SelectContent>
                    {machines.map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Error Code / Category</label>
                <Select value={errorId} onValueChange={(val) => val && setErrorId(val)} required>
                  <SelectTrigger><SelectValue placeholder="Select Error" /></SelectTrigger>
                  <SelectContent>
                    {errorMasters.map(e => <SelectItem key={e.id} value={e.id}>[{e.code}] {e.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {errorId && (
                <div className="p-3 bg-gray-50 border rounded-md text-xs text-gray-600">
                  <span className="font-semibold text-gray-800">Group:</span> {getErrorMaster(errorId)?.group} <br/>
                  <span className="font-semibold text-gray-800">Desc:</span> {getErrorMaster(errorId)?.description}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Reason</label>
                <Input value={reason} onChange={e => setReason(e.target.value)} placeholder="e.g. Broken tool" required />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Detail</label>
                <textarea 
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={detail} 
                  onChange={e => setDetail(e.target.value)} 
                  placeholder="Provide additional details..." 
                  rows={3} 
                />
              </div>

              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12 text-lg mt-4">
                Submit Error Log
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* History Table */}
        <Card className="md:col-span-2 shadow-sm     ">
          <CardHeader>
            <CardTitle>Recent Incident Logs</CardTitle>
            <CardDescription>Live feed of machine stoppages across the factory.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Machine</TableHead>
                    <TableHead>Error Code</TableHead>
                    <TableHead>Error Name</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Detail</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {errorLogs.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="text-center text-gray-500 py-8">No incident logs recorded.</TableCell></TableRow>
                  ) : (
                    errorLogs.map(log => {
                      const err = getErrorMaster(log.errorId);
                      return (
                        <TableRow key={log.id}>
                          <TableCell className="whitespace-nowrap flex items-center gap-1 text-gray-600">
                            <Clock className="w-3 h-3"/> {log.timestamp}
                          </TableCell>
                          <TableCell className="font-medium">{getMachineName(log.machineId)}</TableCell>
                          <TableCell><span className="px-2 py-1 bg-red-100 text-red-800 rounded font-mono text-xs">{err?.code}</span></TableCell>
                          <TableCell>{err?.name}</TableCell>
                          <TableCell>{log.reason}</TableCell>
                          <TableCell className="text-xs text-gray-500 max-w-[200px] truncate">{log.detail}</TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
