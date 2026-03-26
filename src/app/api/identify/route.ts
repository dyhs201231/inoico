import axios from "axios";
import { createHmac } from "crypto";
import { NextResponse } from "next/server";

const defaultOptions = {
  host: process.env.NEXT_PUBLIC_ACRCLOUD_API_HOST,
  endpoint: "/v1/identify",
  signature_version: "1",
  data_type: "audio",
  secure: true,
  access_key: process.env.NEXT_PUBLIC_ACRCLOUD_API_ACCESS_KEY,
  access_secret: process.env.NEXT_PUBLIC_ACRCLOUD_API_SECRET_KEY,
};

function buildStringToSign(
  method: string,
  uri: string,
  accessKey: string,
  dataType: string,
  signatureVersion: string,
  timestamp: number
) {
  return [method, uri, accessKey, dataType, signatureVersion, timestamp].join(
    "\n"
  );
}

function sign(signString: string, accessSecret: string) {
  return createHmac("sha1", accessSecret)
    .update(Buffer.from(signString, "utf-8"))
    .digest()
    .toString("base64");
}

export async function POST(req: Request) {
  if (!defaultOptions.host || !defaultOptions.access_key || !defaultOptions.access_secret) {
    return NextResponse.json({
      success: false,
      message: "환경변수가 설정되지 않았습니다.\n.env.local 파일을 확인해주세요." 
    }, { status: 500 });
  }

  const current = new Date();
  const timestamp = current.getTime() / 1000;

  const stringToSign = buildStringToSign(
    "POST",
    defaultOptions.endpoint,
    defaultOptions.access_key!,
    defaultOptions.data_type,
    defaultOptions.signature_version,
    timestamp
  );
  
  const signature = sign(stringToSign, defaultOptions.access_secret!);
  const formData = await req.formData();
  
  formData.append("signature", signature);
  formData.append("timestamp", timestamp.toString());
  formData.append("access_key", defaultOptions.access_key!);
  formData.append("data_type", defaultOptions.data_type);
  formData.append("signature_version", defaultOptions.signature_version);

  const url = `http://${defaultOptions.host}${defaultOptions.endpoint}`;

  try {
    const response = await axios.post(url, formData);
    const musicData = response.data.metadata?.music?.[0];
    const releaseDate = musicData?.release_date || "";
    const isrc = musicData?.external_ids?.isrc || "";

    if (musicData) {
      return NextResponse.json({
        title: musicData.title,
        artists: musicData.artists,
        release_date: releaseDate,
        isrc,
      }, { status: 200 });
    } else {
      return NextResponse.json({
        success: false,
        message: "검색 결과가 없습니다." 
      }, { status: 404 });
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "서버 에러가 발생했습니다.",
        error,
      },
      { status: 500 }
    );
  }
}
