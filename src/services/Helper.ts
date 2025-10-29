import { BUCKET, supabase } from "../lib/supabaseConfig";
import {v4 as uuidv4} from "uuid"

export const uploadImage = async (file: File) => {
  if (!file) return null;
  const fileExt = file.name.split(".").pop();
  const fileName = `${uuidv4()}.${fileExt}`;
  const filePath = `${fileName}`;
  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, file, { upsert: false });
  if (uploadError) throw uploadError;
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
};
