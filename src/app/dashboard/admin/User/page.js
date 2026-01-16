'use client';
import React, { useState } from 'react';
import UserManagement from '@/components/UserManagement';
import AdminHeader from '@/components/AdminHeader';

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  return (
    <div className="space-y-4">
      <AdminHeader onSearch={setSearchQuery} value={searchQuery} />
      <h2 className="text-xl font-semibold text-zinc-900 text-black">Users</h2>
      <div>
        <UserManagement searchQuery={searchQuery} />
      </div>
    </div>
  );
}
