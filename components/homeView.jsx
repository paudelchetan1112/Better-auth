"use client"
import React from 'react'
import { authClient } from '@/lib/auth-client'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

const HomeView = () => {
    const {data:session}
=authClient.useSession();
if(!session){
    return(
        <p>Loading...</p>
    )
}
  return (
    <div className="flex flex-col p-4 gap-y-4">
        <Card className="min-w-2xl mx-auto shadow-md space-y-2"> 
            <CardHeader>
                <CardTitle className="text-foreground text-2xl mx-auto">Welcome</CardTitle>
            </CardHeader>
            <CardContent className="bg-gray-200 py-2 rounded text-foreground text-center font-semibold">
                {session.user.name}
            </CardContent>
        </Card>
      
 <Button onClick={()=>authClient.signOut()}>sign out</Button>
    </div>
  )
}

export default HomeView
