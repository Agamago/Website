# The stack was first created through the AWS API on 2026-12-01 with exactly
# the settings in this folder. These blocks let the first `terraform apply`
# adopt those resources instead of creating duplicates. Safe to delete after
# that apply succeeds.

import {
  to = aws_s3_bucket.site
  id = "joeysheridan-com-site"
}
import {
  to = aws_s3_bucket_public_access_block.site
  id = "joeysheridan-com-site"
}
import {
  to = aws_s3_bucket_ownership_controls.site
  id = "joeysheridan-com-site"
}
import {
  to = aws_s3_bucket_server_side_encryption_configuration.site
  id = "joeysheridan-com-site"
}
import {
  to = aws_s3_bucket_versioning.site
  id = "joeysheridan-com-site"
}
import {
  to = aws_s3_bucket_lifecycle_configuration.site
  id = "joeysheridan-com-site"
}
import {
  to = aws_s3_bucket_policy.site
  id = "joeysheridan-com-site"
}
import {
  provider = aws.us_east_1
  to       = aws_acm_certificate.site
  id       = "arn:aws:acm:us-east-1:247874092204:certificate/d4d91548-692a-4330-972d-57dac932e7f2"
}
import {
  to = aws_route53_record.cert_validation["joeysheridan.com"]
  id = "Z093540974VHHGHTNEXE__7320c138e6b37482c260367d9a26cec8.joeysheridan.com_CNAME"
}
import {
  to = aws_route53_record.cert_validation["www.joeysheridan.com"]
  id = "Z093540974VHHGHTNEXE__742ff864cfe8b5a5aeebd83d1d76aafc.www.joeysheridan.com_CNAME"
}
import {
  to = aws_cloudfront_origin_access_control.site
  id = "ESQU99KBJZVYG"
}
import {
  to = aws_cloudfront_function.router
  id = "joeysheridan-com-site-router"
}
import {
  to = aws_cloudfront_distribution.site
  id = "ECD86AWECPCDA"
}
import {
  to = aws_route53_record.alias["joeysheridan.com|A"]
  id = "Z093540974VHHGHTNEXE_joeysheridan.com_A"
}
import {
  to = aws_route53_record.alias["joeysheridan.com|AAAA"]
  id = "Z093540974VHHGHTNEXE_joeysheridan.com_AAAA"
}
import {
  to = aws_route53_record.alias["www.joeysheridan.com|A"]
  id = "Z093540974VHHGHTNEXE_www.joeysheridan.com_A"
}
import {
  to = aws_route53_record.alias["www.joeysheridan.com|AAAA"]
  id = "Z093540974VHHGHTNEXE_www.joeysheridan.com_AAAA"
}
import {
  to = aws_iam_openid_connect_provider.github[0]
  id = "arn:aws:iam::247874092204:oidc-provider/token.actions.githubusercontent.com"
}
import {
  to = aws_iam_role.deploy
  id = "joeysheridan-com-site-github-deploy"
}
import {
  to = aws_iam_role_policy.deploy
  id = "joeysheridan-com-site-github-deploy:deploy-site"
}
