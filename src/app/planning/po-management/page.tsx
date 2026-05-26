"use client";

import React, { useState } from "react";
import { useMasterData } from "@/lib/context/MasterDataContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

export default function POManagementPage() {
  const { purchaseOrders, setPurchaseOrders, molds } = useMasterData();
  const [openDialog, setOpenDialog] = useState(false);
  type FormDataState = Record<string, string | string[]>;
  const [formData, setFormData] = useState<FormDataState>({});

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleMoldToggle = (moldId: string) => {
    const selected = (formData.moldIds as string[]) || [];
    if (selected.includes(moldId)) {
      handleInputChange("moldIds", selected.filter((id) => id !== moldId));
    } else {
      handleInputChange("moldIds", [...selected, moldId]);
    }
  };

  const savePO = () => {
    setPurchaseOrders([
      ...purchaseOrders,
      {
        id: Date.now().toString(),
        poNumber: formData.poNumber as string,
        receiptDate: formData.receiptDate as string,
        customer: formData.customer as string,
        deliveryRequestDate: formData.deliveryRequestDate as string,
        dateOfFulfillment: formData.dateOfFulfillment as string,
        moldIds: (formData.moldIds as string[]) || [],
        priority: formData.priority as string,
        description: formData.description as string
      }
    ]);
    setOpenDialog(false);
    setFormData({});
  };

  const getMoldNames = (ids: string[]) => ids.map(id => molds.find(m => m.id === id)?.name || id).join(", ");

  return (
    <div className="flex flex-col gap-6 max-w-8xl mx-auto min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col gap-2 border-b pb-4">
        <h1 className="text-2xl font-bold text-[#1e3a8a]">Purchase Order (PO) Management</h1>
        <p className="text-gray-500 text-sm">Import new purchase orders and assign multiple accompanying mold codes to closely track delivery deadlines.</p>
      </div>

      <div className="bg-white p-6 rounded-lg border shadow-sm">
        <div className="flex justify-between items-center mb-6 border-b pb-2">
          <h2 className="text-lg font-semibold text-gray-800">PO List</h2>
          <Dialog open={openDialog} onOpenChange={(open) => { setOpenDialog(open); if (!open) setFormData({}); }}>
            <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add PO</Button></DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader><DialogTitle>Add New Purchase Order</DialogTitle></DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2"><label className="text-sm font-medium">PO Number</label><Input onChange={(e) => handleInputChange('poNumber', e.target.value)} /></div>
                <div className="space-y-2"><label className="text-sm font-medium">Customer</label><Input onChange={(e) => handleInputChange('customer', e.target.value)} /></div>

                <div className="space-y-2"><label className="text-sm font-medium">PO Receipt Date</label><Input type="date" onChange={(e) => handleInputChange('receiptDate', e.target.value)} /></div>
                <div className="space-y-2"><label className="text-sm font-medium">Delivery Request Date</label><Input type="date" onChange={(e) => handleInputChange('deliveryRequestDate', e.target.value)} /></div>

                <div className="space-y-2"><label className="text-sm font-medium">Date of Fulfillment</label><Input type="date" onChange={(e) => handleInputChange('dateOfFulfillment', e.target.value)} /></div>
                <div className="space-y-2"><label className="text-sm font-medium">Priority</label>
                  <Select onValueChange={(val) => val && handleInputChange('priority', val as string)}>
                    <SelectTrigger><SelectValue placeholder="Select Priority" /></SelectTrigger>
                    <SelectContent><SelectItem value="High">High</SelectItem><SelectItem value="Normal">Normal</SelectItem><SelectItem value="Low">Low</SelectItem></SelectContent>
                  </Select>
                </div>

                <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Description</label><Input onChange={(e) => handleInputChange('description', e.target.value)} /></div>

                <div className="col-span-2 space-y-2"><label className="text-sm font-medium">List of Molds</label>
                  <div className="flex flex-col gap-2 p-4 border rounded-md max-h-48 overflow-y-auto">
                    {molds.length === 0 ? <p className="text-sm text-gray-500">No molds available. Add them in Master Data.</p> :
                      molds.map(mold => (
                        <div key={mold.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={`mold-${mold.id}`}
                            checked={(formData.moldIds as string[] || []).includes(mold.id)}
                            onCheckedChange={() => handleMoldToggle(mold.id)}
                          />
                          <label htmlFor={`mold-${mold.id}`} className="text-sm font-medium leading-none">{mold.name} ({mold.model})</label>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
              <DialogFooter><Button onClick={savePO} className="bg-[#1e3a8a]">Save PO</Button></DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <Table>
          <TableHeader><TableRow>
            <TableHead>PO Number</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Receipt Date</TableHead>
            <TableHead>Fulfillment Date</TableHead>
            <TableHead>Molds</TableHead>
            <TableHead>Priority</TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {purchaseOrders.length === 0 ? <TableRow><TableCell colSpan={6} className="text-center text-gray-500">No POs found.</TableCell></TableRow> :
              purchaseOrders.map(po => (
                <TableRow key={po.id}>
                  <TableCell className="font-medium">{po.poNumber}</TableCell>
                  <TableCell>{po.customer}</TableCell>
                  <TableCell>{po.receiptDate}</TableCell>
                  <TableCell>{po.dateOfFulfillment}</TableCell>
                  <TableCell className="max-w-[200px] truncate" title={getMoldNames(po.moldIds)}>{getMoldNames(po.moldIds)}</TableCell>
                  <TableCell>{po.priority}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
