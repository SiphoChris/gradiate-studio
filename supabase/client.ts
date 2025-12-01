
import { createClient } from '@supabase/supabase-js'
import {variables} from '@/config/env'

const {SUPABASE_KEY, SUPABASE_URL} = variables

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)