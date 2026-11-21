<?php
session_start();

if (!isset($_SESSION["session"])) {
  echo '<script>window.top.location="http://ad.kamfm.edu.bd/"</script>';
}