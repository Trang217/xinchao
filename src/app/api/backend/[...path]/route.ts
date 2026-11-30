import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL= "http://localhost:8090/api";
const MAX_BODY_SIZE = 10 * 1024 * 1024;
type RouteContext = {
    params: Promise<{path: string[]}>;
}

async function handler(request:NextRequest, context:RouteContext){
    // get path
    const params = await context.params;

    if(params.path.length === 0){
         return NextResponse.json({message: "Invalid path"}, {status: 400})
    }

    for (const item of params.path) {
        if (
            !item ||
            item === "." ||
            item === ".." ||
            item.includes("/") ||
            item.includes("\\")
        ) {
            return NextResponse.json(
            { message: "Invalid path" },
            { status: 400 }
            );
        };
    };

    const encodePath = params.path.map( param => encodeURIComponent(param)).join("/");
    const backendUrl = new URL(`${BACKEND_URL}/${encodePath}`);

    // Keep query parameters such as ?page=0&size=10
    backendUrl.search = request.nextUrl.search;

    // Get HTTP method
    const method = request.method;
    const isWriteRequest = method === "POST" || method === "PUT" || method === "PATCH" || method === "DELETE";

    if(isWriteRequest){
        const origin = request.headers.get("origin");

        if(!origin || origin !== request.nextUrl.origin){
            return NextResponse.json({message: "Forbidden origin"}, {status: 403})
        }
    }

     // get Jwt from cookie
    const token = (await cookies()).get("auth_token")?.value;

    if(!token){
        return NextResponse.json({message: "Unauthorize"}, {status: 401})
    }

    // reprepare request header
    const headers = new Headers();
    headers.set("Authorization", `Bearer ${token}`);
    const contentType = request.headers.get("content-type");
    if(contentType){
        headers.set("Content-Type", contentType);
    }

    try {
        let body:ArrayBuffer | undefined;
        if(isWriteRequest){
            const contentLength = Number(request.headers.get("content-length") || 0);

            if (contentLength > MAX_BODY_SIZE) {
                return NextResponse.json({ message: "Request too large" },{ status: 413 });
            };

            body = await request.arrayBuffer();

            if (body.byteLength > MAX_BODY_SIZE){
                return NextResponse.json({ message: "Request too large" },{ status: 413 });
            }
        };

        const response = await fetch(backendUrl,{
            method: method,
            headers: headers,
            body: body,
            cache:"no-store",
            redirect:"manual"
        });

        // check if backend return redirect
        if (response.status >= 300 && response.status < 400) {
            return NextResponse.json(
                { message: "Unexpected backend redirect" }, { status: 502 });
        }

        let responseBody: ArrayBuffer | null = null;

        if (response.status !== 204 && response.status !== 205) {
            responseBody = await response.arrayBuffer();
        }

        const responseHeaders = new Headers();
        const responseContentType = response.headers.get("content-type");

        if (responseContentType) {
            responseHeaders.set("Content-Type", responseContentType); 
         }

        return new NextResponse(responseBody, { status: response.status,headers: responseHeaders });
      
    } catch (error) {
         console.error("error:", error);
         return NextResponse.json({ message: "Cannot connect to Spring Boot" },{ status: 502 });
    }
}

export {
    handler as GET,
    handler as POST,
    handler as PUT,
    handler as PATCH,
    handler as DELETE,
}