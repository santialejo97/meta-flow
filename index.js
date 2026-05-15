const crypto = require("crypto");
const express = require("express");

const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json());

const PRIVATE_KEY = `-----BEGIN RSA PRIVATE KEY-----
MIIEogIBAAKCAQEAoR2JXbByeDCkqLg8jOjcP9WNalzQUnJOoAwzaGXA9pacabce
WIs4VABKXY7VOw0nlPd/Q3iuvl8DaPM5Lej3r5mAYcMTzCi3QF8nCT5f6EEr1CT/
aXrJsMDTU8sV97S1wEIIhHy7VEaQdAoeJLEZa54pRNNkVjVCmN3gs4vKHnDdcfXO
iCksrpTn6njAIX6yTwgLJ+ef33zOFyTbaDShR3PCHetrdAuR8DyIQBMwhjTzEyyi
LKy+0xaWG5vKxdD1FkVL2ibS+vunCVAAQxYpmeWNxSQlyzUv132M+9tVKUhYt3pv
cSOtFMlpvnSYFIOrms7Qoyo/eEJ5VAeOwIHEmwIDAQABAoIBADQUGBLwtg+jqZXf
97KUkp0PqmZ3Gd+Mk12ok/Vq7rTGekixqF12ov6EGYWkZchwuBqu5bQpjlJ6499I
v3LXmzhnpdfz9rJHdvSXzUZvoxCwADrSurydtBQuQCEVxEQNZbJ/pcEtkF/tb0QT
AStbE5x1w2E783LqRFylW7ytsuejkJFSlWYX7yMBg5KFZisFJZqyseHuvlLrWLIF
6b+PafRWc75dymL+llalQw1gPVlMHAgcXur0VOOg4rAJIWoCJXr6HF4w2FEy1fc5
WW7MTaAbAuqEeY86WEpL+IT1UHOUWRKXs+iXgJUD1o5vvEyAPjT+iUf/Lqf5UP49
AnpqUgECgYEA0kYVw7ON93TE5rLLWh7wn+NyUYwebVHL4Nir3RCfpZtAegxoWI04
gq5JbsQHQtksqiCySDrLeZhbdQ4pdNLX6Ejn+hyl0GBEp5FV9fMFXBWKk9R/TpGc
N3T9fHz4jhLBzPLM91uFfbPE6StAEcfy85SHcuAXBp9qFYnPZt0lXTUCgYEAxCbP
VSquSWVPJt9mVS7juFHEwFHq1n9EHyk4du209vyhZTTgjRdw6qaL7Mm8Ix6cIs44
I7ekLDDM11+sIYMr6HyMNyaHT+vJ3CghSHlfu/caXBjFqVsAIVHSAySdr2QyF0kd
iRiS3BXxaezYW86KZvI1mTxmFx34L0zB0JiSZI8CgYBzVB9R1CR0aeYpBj2Ec13U
xCIKWgjCOs/QxeYVfK2jXjCSAEYm82XgPwllqDy3THgz43UFKsI5MfhPjnHsckwb
Sgl548aKMJLXOV5lZGI3LFVyWWVtyW1d+VuisMR+4AjNiQokTV09IaFJpgAhAILf
WEKmHgRjDIJZx9kqePaqVQKBgCNszu0WtDtVLKJcnmKsATx8qAgDw2HRwj/OdgAk
lhY1MgDRN+zDWwVF5udw16WQFarDi6gHtoK0nYoYIUI8KmXmeHxNXQq2DtLP/JLW
OM/9pKkVYD1hzfg2irM+navbcKB79/WWlo9g9ySmPbz25FALVlrCab2rD/Oa7TX7
GBVJAoGAP1JP2nXjWUXOSkgfHmz18vpy0pXm7Cf4dIggw+HwErR4Cx72ygipa7Tu
RvtW3L9IQ/bPd1jOKfcokWOq7Li2XluRYQS3hFEQBBuVpG4/f6Wm33UIF6mF/Uze
KyHz7V0hxR3s/fRNDZlSvXAa6+xgD3CK8A4s6DzZBbgJIGWUqJQ=
-----END RSA PRIVATE KEY-----`;

const body = {
  encrypted_flow_data:
    "9xHh8VK1v/97ORTZylwwoDCZW+gA+hmRqTPmv3UPWidUfdCeKzkw+K6RVihtEl0cdA==",
  encrypted_aes_key:
    "n8oBaw9b6PohIUe0/qyf8sa2Xr87ckQ+UKyG+eCOS+RTpa4XN2dv9805HsmMwII+BSFP0rgQ9JxOs8swa3Row71xCn4pT2VO1pTMGAwc8heuLzG3Cc01QncvrEGfoJzS1f1AN8cqH5QhT3kPtTpxVSKOwnYyCsMYfBdjkODQiuwrp+8vfPlp63VG2SiYaPxgVfGJ0sgnbUaFj78prG8ZRe0UB7gHYCUF0CPOpbvIFeImWWO/Ntcuw/QWv6iDL+PsHWA9/5ylAcOih8bqEyLbPldC6CBVO8plvsPE8hJnNLeTfQsUChw2IHKOsaDnrZV/VyqL0JE05fbQyys52xIxog==",
  initial_vector: "q5oaljEnkkdBPOM9KDIlSw==",
};

app.post("/data", async (req, res) => {
  const { decryptedBody, aesKeyBuffer, initialVectorBuffer } = decryptRequest(
    req.body,
    PRIVATE_KEY,
  );

  const { screen, data, version, action } = decryptedBody;
  // Return the next screen & data to the client
  const screenData = {
    screen: "PASO_DOS",
    data: {
      some_key: "some_value",
    },
  };

  console.log({
    data: encryptResponse(screenData, aesKeyBuffer, initialVectorBuffer),
  });

  res.send(encryptResponse(screenData, aesKeyBuffer, initialVectorBuffer));
});

const decryptRequest = (body, privatePem) => {
  const { encrypted_aes_key, encrypted_flow_data, initial_vector } = body;

  // Decrypt the AES key created by the client
  const decryptedAesKey = crypto.privateDecrypt(
    {
      key: crypto.createPrivateKey(privatePem),
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256",
    },
    Buffer.from(encrypted_aes_key, "base64"),
  );

  // Decrypt the Flow data
  const flowDataBuffer = Buffer.from(encrypted_flow_data, "base64");
  const initialVectorBuffer = Buffer.from(initial_vector, "base64");

  const TAG_LENGTH = 16;
  const encrypted_flow_data_body = flowDataBuffer.subarray(0, -TAG_LENGTH);
  const encrypted_flow_data_tag = flowDataBuffer.subarray(-TAG_LENGTH);

  const decipher = crypto.createDecipheriv(
    "aes-128-gcm",
    decryptedAesKey,
    initialVectorBuffer,
  );
  decipher.setAuthTag(encrypted_flow_data_tag);

  const decryptedJSONString = Buffer.concat([
    decipher.update(encrypted_flow_data_body),
    decipher.final(),
  ]).toString("utf-8");

  return {
    decryptedBody: JSON.parse(decryptedJSONString),
    aesKeyBuffer: decryptedAesKey,
    initialVectorBuffer,
  };
};

const encryptResponse = (response, aesKeyBuffer, initialVectorBuffer) => {
  // Flip the initialization vector
  const flipped_iv = [];
  for (const pair of initialVectorBuffer.entries()) {
    flipped_iv.push(~pair[1]);
  }
  // Encrypt the response data
  const cipher = crypto.createCipheriv(
    "aes-128-gcm",
    aesKeyBuffer,
    Buffer.from(flipped_iv),
  );
  return Buffer.concat([
    cipher.update(JSON.stringify(response), "utf-8"),
    cipher.final(),
    cipher.getAuthTag(),
  ]).toString("base64");
};

app.listen(PORT, () => {
  console.log(`App is listening on port ${PORT}!`);
});
