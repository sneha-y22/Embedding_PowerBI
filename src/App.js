import logo from "./logo.svg";
import "./App.css";
import { PowerBIEmbed } from "powerbi-client-react";
import { models } from "powerbi-client";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <PowerBIEmbed
          embedConfig={{
            type: "report", // Supported types: report, dashboard, tile, visual, qna, paginated report and create
            id: "d4103c31-ae2f-4852-a5ab-8a858eb46186",
            embedUrl:
              "https://app.powerbi.com/reportEmbed?reportId=d4103c31-ae2f-4852-a5ab-8a858eb46186&groupId=25ce08fc-02ee-4e14-a9d9-23b37b5532d1&w=2&config=eyJjbHVzdGVyVXJsIjoiaHR0cHM6Ly9XQUJJLUlORElBLUNFTlRSQUwtQS1QUklNQVJZLXJlZGlyZWN0LmFuYWx5c2lzLndpbmRvd3MubmV0IiwiZW1iZWRGZWF0dXJlcyI6eyJ1c2FnZU1ldHJpY3NWTmV4dCI6dHJ1ZX19",
            accessToken:
              "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6InJ0c0ZULWItN0x1WTdEVlllU05LY0lKN1ZuYyIsImtpZCI6InJ0c0ZULWItN0x1WTdEVlllU05LY0lKN1ZuYyJ9.eyJhdWQiOiJodHRwczovL2FuYWx5c2lzLndpbmRvd3MubmV0L3Bvd2VyYmkvYXBpIiwiaXNzIjoiaHR0cHM6Ly9zdHMud2luZG93cy5uZXQvZDk1YmY0ZWItMGVlNy00NjNmLTg1NzktYWU3YjA5YTVhOTQyLyIsImlhdCI6MTc2MzA5NzA5NCwibmJmIjoxNzYzMDk3MDk0LCJleHAiOjE3NjMxMDI2NTEsImFjY3QiOjAsImFjciI6IjEiLCJhaW8iOiJBWFFBaS84YUFBQUFucWVFYlQyMFZrYjZpam9vZkV4MmxmWUJwZDB2a1dhZm9IcjR1ZkFvNW5YK0lBMGt6UVNyWjdhbFdQUHl0ZXdxZGIrN1BHcUJCTThXaDRKWGViMUxidWVFRm8vb3Ardi9QNytPN21OZVQySDFTNEt4akIvbVFCejY1RU5tNVlaUmVsS0VFS0x3KzgvUjZEaWdvbURwVmc9PSIsImFtciI6WyJwd2QiLCJtZmEiXSwiYXBwaWQiOiI4NzFjMDEwZi01ZTYxLTRmYjEtODNhYy05ODYxMGE3ZTkxMTAiLCJhcHBpZGFjciI6IjAiLCJmYW1pbHlfbmFtZSI6IllhZGF2IiwiZ2l2ZW5fbmFtZSI6IlNuZWhhIiwiaWR0eXAiOiJ1c2VyIiwiaXBhZGRyIjoiMTAzLjk4LjE4OS4yMDAiLCJuYW1lIjoiU25laGEgWWFkYXYiLCJvaWQiOiJjNjljMWI5NS1mOTQ0LTQyZDgtYjVhYy0xNTNmZWVmZGNkMTIiLCJwdWlkIjoiMTAwMzIwMDUxRjg4RkQyMyIsInJoIjoiMS5BVk1BNl9SYjJlY09QMGFGZWE1N0NhV3BRZ2tBQUFBQUFBQUF3QUFBQUFBQUFBQXJBU3RUQUEuIiwic2NwIjoidXNlcl9pbXBlcnNvbmF0aW9uIiwic2lkIjoiMDBhOWRjNzktNzE4Yy0zODkzLTYzNGQtZmE2OWI0YjBlNTEyIiwic2lnbmluX3N0YXRlIjpbImttc2kiXSwic3ViIjoibWFLNUsteVBwVGRkR1N5RHhMc09lOGhNemVPd29zWVdfUjNYbEFYbDBQayIsInRpZCI6ImQ5NWJmNGViLTBlZTctNDYzZi04NTc5LWFlN2IwOWE1YTk0MiIsInVuaXF1ZV9uYW1lIjoic25laGEueWFkYXZAcmVmcmFjdGNvbnN1bHRpbmcuY29tIiwidXBuIjoic25laGEueWFkYXZAcmVmcmFjdGNvbnN1bHRpbmcuY29tIiwidXRpIjoiM0tnMmdhQW8yMEtxalFJcmdId3VBQSIsInZlciI6IjEuMCIsIndpZHMiOlsiYjc5ZmJmNGQtM2VmOS00Njg5LTgxNDMtNzZiMTk0ZTg1NTA5Il0sInhtc19hY3RfZmN0IjoiMyA1IiwieG1zX2Z0ZCI6IjIyRkVvTzBsUHhaTkRwUGVZQjlsNlI5UmpnbnFRMzJWakJJc0p6WTZZellCYTI5eVpXRmpaVzUwY21Gc0xXUnpiWE0iLCJ4bXNfaWRyZWwiOiIxMiAxIiwieG1zX3N1Yl9mY3QiOiIxNCAzIn0.EErLfQcKzx9zIB521lYq_5Ilj9_GYeH4qv4VwnsNVhTSSLHqdl2Wyh1iGPhljsjtfI6TcfWMEiIVw38xG_wys81gAqq125KXdrFyo5KUaOD13jjmh5UbFwnI-Ma-tJCkz6tZUd_iLrdXzNE-qY-Eq0aASooWrPoHNv88-stZcte7-v0EU6ohZDx9TzvMTzpGCnL8GlqNTWutICQNdrvZyuIkmdYOGLa994gHemDMZmoHhsKSfwBwSuBnu92mI91XSpbjS61TFuhVdqMdLABZT85ehgDvxrp9v1KndANqavOr0P9oJ2GMS2zZHzd8c5Ja9x-98JOsoRnlsrhAPLWAWQ",
            tokenType: models.TokenType.Aad, // Use models.TokenType.Aad for SaaS embed
            settings: {
              panes: {
                filters: {
                  expanded: false,
                  visible: false,
                },
              },
              background: models.BackgroundType.Transparent,
            },
          }}
          eventHandlers={
            new Map([
              [
                "loaded",
                function () {
                  console.log("Report loaded");
                },
              ],
              [
                "rendered",
                function () {
                  console.log("Report rendered");
                },
              ],
              [
                "error",
                function (event) {
                  console.log(event.detail);
                },
              ],
              ["visualClicked", () => console.log("visual clicked")],
              ["pageChanged", (event) => console.log(event)],
            ])
          }
          cssClassName={"Embed-Container"}
          getEmbeddedComponent={(embeddedReport) => {
            window.report = embeddedReport;
          }}
        />
      </header>
    </div>
  );
}

export default App;
