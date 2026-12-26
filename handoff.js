if(/^#(?:access_token|error|error_code)=/.test(location.hash)){
  const fragment=location.hash
  history.replaceState(null,'','/')
  location.replace('/auth/confirm/'+fragment)
}
