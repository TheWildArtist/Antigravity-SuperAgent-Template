const testPinecone = async () => {
  const host = 'https://super-agent-memory-tj1px2r.svc.aped-4627-b74a.pinecone.io'
  const apiKey = 'pcsk_4mJet3_NTYHGCCgC1WUbdyXxJqioFWufKce658ZzMjvJ1p7irPQwYnmTRgdCnpWhBEwBCq'

  console.log('--- TESTING PINECONE CONNECTION ---')
  console.log(`Target Host: ${host}`)

  try {
    const response = await fetch(`${host}/describe_index_stats`, {
      headers: { 'Api-Key': apiKey }
    })

    const data = await response.json()
    if (response.ok) {
      console.log('SUCCESS: Pinecone is ONLINE!')
      console.log('Index Stats:', JSON.stringify(data, null, 2))
    } else {
      console.log('FAILED: Pinecone returned an error.', data)
    }
  } catch (error) {
    console.log('ERROR: Could not reach Pinecone server.', error.message)
  }
}

testPinecone()
