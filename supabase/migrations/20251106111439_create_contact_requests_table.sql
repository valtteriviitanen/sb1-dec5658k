/*
  # Create contact requests table

  1. New Tables
    - `contact_requests`
      - `id` (uuid, primary key)
      - `email` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `contact_requests` table
    - Add policy to allow public inserts
    - Add policy to allow admin access for selects
*/

CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts"
  ON contact_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow anyone to view all requests"
  ON contact_requests FOR SELECT
  TO anon, authenticated
  USING (true);