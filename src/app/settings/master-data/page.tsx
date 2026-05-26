"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";
import { useMasterData } from "@/lib/context/MasterDataContext";

export default function MasterDataPage() {
  const [activeTab, setActiveTab] = useState("department");

  // Get shared state from context
  const {
    departments, setDepartments,
    users, setUsers,
    molds, setMolds,
    operations, setOperations,
    opContents, setOpContents,
    machineTypes, setMachineTypes,
    machines, setMachines,
    errorMasters, setErrorMasters,
    maintenanceChecks, setMaintenanceChecks
  } = useMasterData();

  // Form States (for creating new items)
  type FormDataState = Record<string, string | string[]>;
  const [formData, setFormData] = useState<FormDataState>({});

  // Dialog Open States
  const [openDialog, setOpenDialog] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRoleToggle = (role: string) => {
    const roles = formData.roles || [];
    if (roles.includes(role)) {
      handleInputChange("roles", (roles as string[]).filter((r: string) => r !== role));
    } else {
      handleInputChange("roles", [...(roles as string[]), role]);
    }
  };

  const closeDialog = () => {
    setOpenDialog(null);
    setFormData({});
  };

  const saveDepartment = () => {
    setDepartments([...departments, { id: Date.now().toString(), name: formData.name as string, description: formData.description as string, status: formData.status as string }]);
    closeDialog();
  };

  const saveUser = () => {
    setUsers([...users, { id: Date.now().toString(), fullName: formData.fullName as string, username: formData.username as string, department: formData.department as string, status: formData.status as string, roles: formData.roles as string[] || [] }]);
    closeDialog();
  };

  const saveMold = () => {
    setMolds([...molds, { id: Date.now().toString(), name: formData.name as string, model: formData.model as string, description: formData.description as string, status: formData.status as string }]);
    closeDialog();
  };

  const saveOperation = () => {
    setOperations([...operations, { id: Date.now().toString(), name: formData.name as string, description: formData.description as string, status: formData.status as string }]);
    closeDialog();
  };

  const saveOpContent = () => {
    setOpContents([...opContents, { id: Date.now().toString(), name: formData.name as string, targetDays: formData.targetDays as string, department: formData.department as string, description: formData.description as string, status: formData.status as string }]);
    closeDialog();
  };

  const saveMachineType = () => {
    setMachineTypes([...machineTypes, { id: Date.now().toString(), name: formData.name as string, description: formData.description as string, status: formData.status as string }]);
    closeDialog();
  };

  const saveMachine = () => {
    setMachines([...machines, {
      id: Date.now().toString(), name: formData.name as string, manufacturer: formData.manufacturer as string,
      manufacturingCode: formData.manufacturingCode as string, managementCode: formData.managmentCode as string, machineNumber: formData.machineNumber as string,
      serialNumber: formData.serialNumber as string, assetNumber: formData.assetNumber as string,
      factoryEntryDate: formData.factoryEntryDate as string, inspectionDate: formData.inspectionDate as string,
      startDateOfUse: formData.startDateOfUse as string, placeOfUse: formData.placeOfUse as string, machineType: formData.machineType as string, status: formData.status as string
    }]);
    closeDialog();
  };

  const saveErrorMaster = () => {
    setErrorMasters([...errorMasters, { id: Date.now().toString(), code: formData.code as string, group: formData.group as string, name: formData.name as string, description: formData.description as string }]);
    closeDialog();
  };

  const saveMaintenanceCheck = () => {
    setMaintenanceChecks([...maintenanceChecks, { id: Date.now().toString(), name: formData.name as string, description: formData.description as string }]);
    closeDialog();
  };

  return (
    <div className="flex flex-col gap-6 max-w-8xl mx-auto min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col gap-2 border-b pb-4">
        <h1 className="text-2xl font-bold text-[#1e3a8a]">Master Data Configuration</h1>
        <p className="text-gray-500 text-sm">Manage the foundational data, departments, roles, molds, operations, and machinery.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="flex flex-wrap h-auto w-full p-1 bg-gray-100 justify-start rounded-md">
          <TabsTrigger value="department" className="data-[state=active]:bg-white data-[state=active]:text-[#1e3a8a] py-2">Departments</TabsTrigger>
          <TabsTrigger value="user" className="data-[state=active]:bg-white data-[state=active]:text-[#1e3a8a] py-2">Users & Permissions</TabsTrigger>
          <TabsTrigger value="mold" className="data-[state=active]:bg-white data-[state=active]:text-[#1e3a8a] py-2">Molds</TabsTrigger>
          <TabsTrigger value="operation" className="data-[state=active]:bg-white data-[state=active]:text-[#1e3a8a] py-2">Operations</TabsTrigger>
          <TabsTrigger value="opContent" className="data-[state=active]:bg-white data-[state=active]:text-[#1e3a8a] py-2">Operation Content</TabsTrigger>
          <TabsTrigger value="machineType" className="data-[state=active]:bg-white data-[state=active]:text-[#1e3a8a] py-2">Machine Types</TabsTrigger>
          <TabsTrigger value="machine" className="data-[state=active]:bg-white data-[state=active]:text-[#1e3a8a] py-2">Machines</TabsTrigger>
          <TabsTrigger value="errorMaster" className="data-[state=active]:bg-white data-[state=active]:text-[#1e3a8a] py-2">Error Master</TabsTrigger>
          <TabsTrigger value="maintenance" className="data-[state=active]:bg-white data-[state=active]:text-[#1e3a8a] py-2">Maintenance Checks</TabsTrigger>
        </TabsList>

        <div className="mt-6 bg-white p-6 rounded-lg border shadow-sm">

          {/* DEPARTMENT TAB */}
          <TabsContent value="department" className="m-0 focus-visible:outline-none">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800">Department Master</h2>
              <Dialog open={openDialog === "dept"} onOpenChange={(open) => !open ? closeDialog() : setOpenDialog("dept")}>
                <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add Department</Button></DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Add New Department</DialogTitle></DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2"><label className="text-sm font-medium">Department Name</label><Input onChange={(e) => handleInputChange('name', e.target.value)} placeholder="e.g. Design" /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Description</label><Input onChange={(e) => handleInputChange('description', e.target.value)} placeholder="Brief description" /></div>
                  </div>
                  <DialogFooter><Button onClick={saveDepartment} className="bg-[#1e3a8a]">Save</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Name</TableHead><TableHead>Description</TableHead></TableRow></TableHeader>
              <TableBody>{departments.map(d => (<TableRow key={d.id}><TableCell>{d.id}</TableCell><TableCell className="font-medium">{d.name}</TableCell><TableCell>{d.description}</TableCell></TableRow>))}</TableBody>
            </Table>
          </TabsContent>

          {/* USER & PERMISSION TAB */}
          <TabsContent value="user" className="m-0 focus-visible:outline-none">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800">User & Permissions</h2>
              <Dialog open={openDialog === "user"} onOpenChange={(open) => !open ? closeDialog() : setOpenDialog("user")}>
                <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add User</Button></DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader><DialogTitle>Add New User</DialogTitle></DialogHeader>
                  <div className="grid grid-cols-2 gap-4 py-4">
                    <div className="space-y-2"><label className="text-sm font-medium">Full Name</label><Input onChange={(e) => handleInputChange('fullName', e.target.value)} placeholder="John Doe" /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Username</label><Input onChange={(e) => handleInputChange('username', e.target.value)} placeholder="jdoe" /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Department</label>
                      <Select onValueChange={(val) => val && handleInputChange('department', val as string)}>
                        <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                        <SelectContent>{departments.map(d => <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2"><label className="text-sm font-medium">Status</label>
                      <Select onValueChange={(val) => val && handleInputChange('status', val as string)}>
                        <SelectTrigger><SelectValue placeholder="Select Status" /></SelectTrigger>
                        <SelectContent><SelectItem value="Active">Active</SelectItem><SelectItem value="Inactive">Inactive</SelectItem></SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Roles</label>
                      <div className="flex gap-4 p-4 border rounded-md">
                        {["Admin", "Manager", "Operator", "Viewer"].map(role => (
                          <div key={role} className="flex items-center space-x-2">
                            <Checkbox id={role} checked={(formData.roles || []).includes(role)} onCheckedChange={() => handleRoleToggle(role)} />
                            <label htmlFor={role} className="text-sm font-medium leading-none">{role}</label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <DialogFooter><Button onClick={saveUser} className="bg-[#1e3a8a]">Save</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Username</TableHead><TableHead>Department</TableHead><TableHead>Status</TableHead><TableHead>Roles</TableHead></TableRow></TableHeader>
              <TableBody>{users.map(u => (<TableRow key={u.id}><TableCell className="font-medium">{u.fullName}</TableCell><TableCell>{u.username}</TableCell><TableCell>{u.department}</TableCell><TableCell>{u.status}</TableCell><TableCell>{u.roles?.join(', ')}</TableCell></TableRow>))}</TableBody>
            </Table>
          </TabsContent>

          {/* MOLD TAB */}
          <TabsContent value="mold" className="m-0 focus-visible:outline-none">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800">Mold Master</h2>
              <Dialog open={openDialog === "mold"} onOpenChange={(open) => !open ? closeDialog() : setOpenDialog("mold")}>
                <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add Mold</Button></DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Add New Mold</DialogTitle></DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2"><label className="text-sm font-medium">Mold Name</label><Input onChange={(e) => handleInputChange('name', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Model</label><Input onChange={(e) => handleInputChange('model', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Description</label><Input onChange={(e) => handleInputChange('description', e.target.value)} /></div>
                  </div>
                  <DialogFooter><Button onClick={saveMold} className="bg-[#1e3a8a]">Save</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Model</TableHead><TableHead>Description</TableHead></TableRow></TableHeader>
              <TableBody>{molds.map(m => (<TableRow key={m.id}><TableCell className="font-medium">{m.name}</TableCell><TableCell>{m.model}</TableCell><TableCell>{m.description}</TableCell></TableRow>))}</TableBody>
            </Table>
          </TabsContent>

          {/* OPERATION TAB */}
          <TabsContent value="operation" className="m-0 focus-visible:outline-none">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800">Operation Master</h2>
              <Dialog open={openDialog === "operation"} onOpenChange={(open) => !open ? closeDialog() : setOpenDialog("operation")}>
                <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add Operation</Button></DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Add New Operation</DialogTitle></DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2"><label className="text-sm font-medium">Operation Name</label><Input onChange={(e) => handleInputChange('name', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Description</label><Input onChange={(e) => handleInputChange('description', e.target.value)} /></div>
                  </div>
                  <DialogFooter><Button onClick={saveOperation} className="bg-[#1e3a8a]">Save</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Description</TableHead></TableRow></TableHeader>
              <TableBody>{operations.map(o => (<TableRow key={o.id}><TableCell className="font-medium">{o.name}</TableCell><TableCell>{o.description}</TableCell></TableRow>))}</TableBody>
            </Table>
          </TabsContent>

          {/* OPERATION CONTENT TAB */}
          <TabsContent value="opContent" className="m-0 focus-visible:outline-none">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800">Operation Content Master</h2>
              <Dialog open={openDialog === "opContent"} onOpenChange={(open) => !open ? closeDialog() : setOpenDialog("opContent")}>
                <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add Content</Button></DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Add Operation Content</DialogTitle></DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2"><label className="text-sm font-medium">Content Name</label><Input onChange={(e) => handleInputChange('name', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Target (days)</label><Input type="number" onChange={(e) => handleInputChange('targetDays', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Department</label>
                      <Select onValueChange={(val) => val && handleInputChange('department', val as string)}>
                        <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                        <SelectContent>{departments.map(d => <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2"><label className="text-sm font-medium">Description</label><Input onChange={(e) => handleInputChange('description', e.target.value)} /></div>
                  </div>
                  <DialogFooter><Button onClick={saveOpContent} className="bg-[#1e3a8a]">Save</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Target (Days)</TableHead><TableHead>Department</TableHead><TableHead>Description</TableHead></TableRow></TableHeader>
              <TableBody>{opContents.map(o => (<TableRow key={o.id}><TableCell className="font-medium">{o.name}</TableCell><TableCell>{o.targetDays}</TableCell><TableCell>{o.department}</TableCell><TableCell>{o.description}</TableCell></TableRow>))}</TableBody>
            </Table>
          </TabsContent>

          {/* MACHINE TYPE TAB */}
          <TabsContent value="machineType" className="m-0 focus-visible:outline-none">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800">Machine Type Master</h2>
              <Dialog open={openDialog === "machineType"} onOpenChange={(open) => !open ? closeDialog() : setOpenDialog("machineType")}>
                <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add Machine Type</Button></DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Add Machine Type</DialogTitle></DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2"><label className="text-sm font-medium">Machine Type Name</label><Input onChange={(e) => handleInputChange('name', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Description</label><Input onChange={(e) => handleInputChange('description', e.target.value)} /></div>
                  </div>
                  <DialogFooter><Button onClick={saveMachineType} className="bg-[#1e3a8a]">Save</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Description</TableHead></TableRow></TableHeader>
              <TableBody>{machineTypes.map(m => (<TableRow key={m.id}><TableCell className="font-medium">{m.name}</TableCell><TableCell>{m.description}</TableCell></TableRow>))}</TableBody>
            </Table>
          </TabsContent>

          {/* MACHINE TAB */}
          <TabsContent value="machine" className="m-0 focus-visible:outline-none">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800">Machine Master</h2>
              <Dialog open={openDialog === "machine"} onOpenChange={(open) => !open ? closeDialog() : setOpenDialog("machine")}>
                <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add Machine</Button></DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader><DialogTitle>Add Machine</DialogTitle></DialogHeader>
                  <div className="grid grid-cols-2 gap-4 py-4">
                    <div className="space-y-2"><label className="text-sm font-medium">Machine Name</label><Input onChange={(e) => handleInputChange('name', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Machine Type</label>
                      <Select onValueChange={(val) => val && handleInputChange('machineType', val as string)}>
                        <SelectTrigger><SelectValue placeholder="Select Type" /></SelectTrigger>
                        <SelectContent>{machineTypes.map(t => <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2"><label className="text-sm font-medium">Manufacturer</label><Input onChange={(e) => handleInputChange('manufacturer', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Manufacturing Code</label><Input onChange={(e) => handleInputChange('manufacturingCode', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Machine Number</label><Input onChange={(e) => handleInputChange('machineNumber', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Serial Number</label><Input onChange={(e) => handleInputChange('serialNumber', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Asset Number</label><Input onChange={(e) => handleInputChange('assetNumber', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Factory Entry Date</label><Input type="date" onChange={(e) => handleInputChange('factoryEntryDate', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Inspection Date</label><Input type="date" onChange={(e) => handleInputChange('inspectionDate', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Start Date of Use</label><Input type="date" onChange={(e) => handleInputChange('startDateOfUse', e.target.value)} /></div>
                    <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Place of Use</label><Input onChange={(e) => handleInputChange('placeOfUse', e.target.value)} /></div>
                  </div>
                  <DialogFooter><Button onClick={saveMachine} className="bg-[#1e3a8a]">Save</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <div className="overflow-x-auto">
              <Table className="min-w-max">
                <TableHeader><TableRow>
                  <TableHead>Name</TableHead><TableHead>Type</TableHead><TableHead>Manufacturer</TableHead>
                  <TableHead>Mfg Code</TableHead><TableHead>Machine #</TableHead><TableHead>Serial #</TableHead>
                  <TableHead>Asset #</TableHead><TableHead>Entry Date</TableHead><TableHead>Inspection</TableHead>
                  <TableHead>Start Date</TableHead><TableHead>Place</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {machines.map(m => (
                    <TableRow key={m.id}>
                      <TableCell className="font-medium">{m.name}</TableCell><TableCell>{m.machineType}</TableCell>
                      <TableCell>{m.manufacturer}</TableCell><TableCell>{m.manufacturingCode}</TableCell>
                      <TableCell>{m.machineNumber}</TableCell><TableCell>{m.serialNumber}</TableCell>
                      <TableCell>{m.assetNumber}</TableCell><TableCell>{m.factoryEntryDate}</TableCell>
                      <TableCell>{m.inspectionDate}</TableCell><TableCell>{m.startDateOfUse}</TableCell>
                      <TableCell>{m.placeOfUse}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* ERROR MASTER TAB */}
          <TabsContent value="errorMaster" className="m-0 focus-visible:outline-none">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800">Error Master</h2>
              <Dialog open={openDialog === "errorMaster"} onOpenChange={(open) => !open ? closeDialog() : setOpenDialog("errorMaster")}>
                <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add Error Code</Button></DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Add New Error</DialogTitle></DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2"><label className="text-sm font-medium">Error Code</label><Input onChange={(e) => handleInputChange('code', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Error Group</label><Input onChange={(e) => handleInputChange('group', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Error Name</label><Input onChange={(e) => handleInputChange('name', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Description</label><Input onChange={(e) => handleInputChange('description', e.target.value)} /></div>
                  </div>
                  <DialogFooter><Button onClick={saveErrorMaster} className="bg-[#1e3a8a]">Save</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead>Code</TableHead><TableHead>Group</TableHead><TableHead>Name</TableHead><TableHead>Description</TableHead></TableRow></TableHeader>
              <TableBody>{errorMasters.map(e => (<TableRow key={e.id}><TableCell className="font-medium">{e.code}</TableCell><TableCell>{e.group}</TableCell><TableCell>{e.name}</TableCell><TableCell>{e.description}</TableCell></TableRow>))}</TableBody>
            </Table>
          </TabsContent>

          {/* MAINTENANCE CHECK TAB */}
          <TabsContent value="maintenance" className="m-0 focus-visible:outline-none">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800">Maintenance Checks Master</h2>
              <Dialog open={openDialog === "maintenance"} onOpenChange={(open) => !open ? closeDialog() : setOpenDialog("maintenance")}>
                <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add Check</Button></DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Add New Check</DialogTitle></DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2"><label className="text-sm font-medium">Check Name</label><Input onChange={(e) => handleInputChange('name', e.target.value)} /></div>
                    <div className="space-y-2"><label className="text-sm font-medium">Description</label><Input onChange={(e) => handleInputChange('description', e.target.value)} /></div>
                  </div>
                  <DialogFooter><Button onClick={saveMaintenanceCheck} className="bg-[#1e3a8a]">Save</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead>Check Name</TableHead><TableHead>Description</TableHead></TableRow></TableHeader>
              <TableBody>{maintenanceChecks.map(c => (<TableRow key={c.id}><TableCell className="font-medium">{c.name}</TableCell><TableCell>{c.description}</TableCell></TableRow>))}</TableBody>
            </Table>
          </TabsContent>

        </div>
      </Tabs>
    </div>
  );
}
