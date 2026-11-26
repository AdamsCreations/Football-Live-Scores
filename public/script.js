
var matchesPanelFlag = true;
var competitionPanelFlag = true;

function parseTodaysMatchesJSON(jsonResponse) {
  matchesPanelFlag = true;
  console.log("matches flag true");
  document.querySelectorAll(".todays-matches-item").forEach((item) => item.remove());
  document.querySelectorAll(".no-card-content-panel1").forEach((item) => item.remove());
  document.querySelectorAll(".results-item").forEach((item) => item.remove());
  document.querySelectorAll(".fixtures-item").forEach((item) => item.remove());
  if (Array.isArray(jsonResponse) && jsonResponse.length === 0){
    const noCardContent = document.createElement("p")
    noCardContent.classList.add("no-card-content-panel1");
    noCardContent.innerText = "No matches for today.";
    document.getElementById("todays-matches").appendChild(noCardContent);
  }
  jsonResponse.forEach((match) => {
    const matchCard = document.createElement("li");
    matchCard.classList.add("todays-matches-item");
    matchCard.classList.add("match-card");
    matchCard.classList.add(match.status);
    document.getElementById("todays-matches").appendChild(matchCard);

    const time = matchCard.appendChild(document.createElement("p"));
    time.classList.add("time");

    const homeTeamCrest = matchCard.appendChild(document.createElement("img"));
    homeTeamCrest.classList.add("homeTeamCrest");

    const homeTeamName = matchCard.appendChild(document.createElement("p"));
    homeTeamName.classList.add("homeTeamName");

    const homeTeamScore = matchCard.appendChild(document.createElement("p"));
    homeTeamScore.classList.add("homeTeamScore");

    const awayTeamCrest = matchCard.appendChild(document.createElement("img"));
    awayTeamCrest.classList.add("awayTeamCrest");

    const awayTeamName = matchCard.appendChild(document.createElement("p"));
    awayTeamName.classList.add("awayTeamName");

    const awayTeamScore = matchCard.appendChild(document.createElement("p"));
    awayTeamScore.classList.add("awayTeamScore");

    time.innerText = new Date(match.utcDate).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    homeTeamCrest.setAttribute("src", match.homeTeamCrest);
    homeTeamName.innerText = match.homeTeamName;
    homeTeamScore.innerText = match.homeScore;
    awayTeamCrest.setAttribute("src", match.awayTeamCrest);
    awayTeamName.innerText = match.awayTeamName;
    awayTeamScore.innerText = match.awayScore;
  });
}

function parseResultsJSON(jsonResponse) {
  matchesPanelFlag = false;
  console.log("matches flag false");
  document.querySelectorAll(".todays-matches-item").forEach((item) => item.remove());
  document.querySelectorAll(".no-card-content-panel1").forEach((item) => item.remove());
  document.querySelectorAll(".results-item").forEach((item) => item.remove());
  document.querySelectorAll(".fixtures-item").forEach((item) => item.remove());

  if (Array.isArray(jsonResponse) && jsonResponse.length === 0){
    const noCardContent = document.createElement("p")
    noCardContent.classList.add("no-card-content-panel1");
    noCardContent.innerText = "No Results";
    document.getElementById("results").appendChild(noCardContent);
  }

  jsonResponse.forEach((result) => {
    const matchCard = document.createElement("li");
    matchCard.classList.add("results-item");
    matchCard.classList.add("match-card")
    document.getElementById("results").appendChild(matchCard);

    const date = matchCard.appendChild(document.createElement("p"));
    date.classList.add("date");

    const homeTeamCrest = matchCard.appendChild(document.createElement("img"));
    homeTeamCrest.classList.add("homeTeamCrest");

    const homeTeamName = matchCard.appendChild(document.createElement("p"));
    homeTeamName.classList.add("homeTeamName");

    const homeTeamScore = matchCard.appendChild(document.createElement("p"));
    homeTeamScore.classList.add("homeTeamScore");

    const awayTeamCrest = matchCard.appendChild(document.createElement("img"));
    awayTeamCrest.classList.add("awayTeamCrest");

    const awayTeamName = matchCard.appendChild(document.createElement("p"));
    awayTeamName.classList.add("awayTeamName");

    const awayTeamScore = matchCard.appendChild(document.createElement("p"));
    awayTeamScore.classList.add("awayTeamScore");

    date.innerText = new Date(result.utcDate).toLocaleDateString("en-US",{
      year: "numeric",
      weekday: "short",
      day:"numeric"
    })
    homeTeamCrest.setAttribute("src", result.homeTeamCrest);
    homeTeamName.innerText = result.homeTeamName;
    homeTeamScore.innerText = result.homeScore;
    awayTeamCrest.setAttribute("src", result.awayTeamCrest);
    awayTeamName.innerText = result.awayTeamName;
    awayTeamScore.innerText = result.awayScore;
  });
}

function parseFixturesJSON(jsonResponse) {
  matchesPanelFlag = false;
  console.log("matches flag false");
  document.querySelectorAll(".todays-matches-item").forEach((item) => item.remove());
  document.querySelectorAll(".no-card-content-panel1").forEach((item) => item.remove());
  document.querySelectorAll(".results-item").forEach((item) => item.remove());
  document.querySelectorAll(".fixtures-item").forEach((item) => item.remove());

  if (Array.isArray(jsonResponse) && jsonResponse.length === 0){
    const noCardContent = document.createElement("p")
    noCardContent.classList.add("no-card-content-panel1");
    noCardContent.innerText = "No upcomming fixtures.";
    document.getElementById("fixtures").appendChild(noCardContent);
  }

  jsonResponse.forEach((fixture) => {
    const matchCard = document.createElement("li");
    matchCard.classList.add("fixtures-item");
    matchCard.classList.add("match-card")
    document.getElementById("fixtures").appendChild(matchCard);

    const date = matchCard.appendChild(document.createElement("p"));
    date.classList.add("date");

    const time = matchCard.appendChild(document.createElement("p"));
    time.classList.add("time");

    const homeTeamCrest = matchCard.appendChild(document.createElement("img"));
    homeTeamCrest.classList.add("homeTeamCrest");

    const homeTeamName = matchCard.appendChild(document.createElement("p"));
    homeTeamName.classList.add("homeTeamName");

    const homeTeamScore = matchCard.appendChild(document.createElement("p"));
    homeTeamScore.classList.add("homeTeamScore");

    const awayTeamCrest = matchCard.appendChild(document.createElement("img"));
    awayTeamCrest.classList.add("awayTeamCrest");

    const awayTeamName = matchCard.appendChild(document.createElement("p"));
    awayTeamName.classList.add("awayTeamName");

    const awayTeamScore = matchCard.appendChild(document.createElement("p"));
    awayTeamScore.classList.add("awayTeamScore");

    date.innerText = new Date(fixture.utcDate).toLocaleDateString("en-US",{
      year: "numeric",
      weekday: "short",
      day:"numeric"
    })

    time.innerText = new Date(fixture.utcDate).toLocaleString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,

    });
    homeTeamCrest.setAttribute("src", fixture.homeTeamCrest);
    homeTeamName.innerText = fixture.homeTeamName;
    homeTeamScore.innerText = fixture.homeScore;
    awayTeamCrest.setAttribute("src", fixture.awayTeamCrest);
    awayTeamName.innerText = fixture.awayTeamName;
    awayTeamScore.innerText = fixture.awayScore;
  });
}

function parseStandingsJSON(jsonResponse) {
  competitionPanelFlag = true;
  console.log("competition flag true");
  document.querySelectorAll(".standings-item").forEach((item) => item.remove());
  document.querySelectorAll(".no-card-content-panel2").forEach((item) => item.remove());
  document.querySelectorAll(".top-goal-scorers-item").forEach((item) => item.remove());
  if (Array.isArray(jsonResponse) && jsonResponse.length === 0){
    const noCardContent = document.createElement("p")
    noCardContent.classList.add("no-card-content-panel2");
    noCardContent.innerText = "Standing Unavilable";
    document.getElementById("standings").appendChild(noCardContent);
  }
  jsonResponse.forEach((team) => {
    const teamCard = document.createElement("li");
    teamCard.classList.add("standings-item");
    document.getElementById("standings").appendChild(teamCard);

    const position = teamCard.appendChild(document.createElement("p"));
    position.classList.add("position");

    const crest = teamCard.appendChild(document.createElement("img"));
    crest.classList.add("crest");

    const name = teamCard.appendChild(document.createElement("p"));
    name.classList.add("name");

    const played = teamCard.appendChild(document.createElement("p"));
    played.classList.add("played");

    const won = teamCard.appendChild(document.createElement("p"));
    won.classList.add("won");

    const draw = teamCard.appendChild(document.createElement("p"));
    draw.classList.add("draw");

    const lost = teamCard.appendChild(document.createElement("p"));
    lost.classList.add("lost");

    const goalsFor = teamCard.appendChild(document.createElement("p"));
    goalsFor.classList.add("goalsFor");

    const goalsAgainst = teamCard.appendChild(document.createElement("p"));
    goalsAgainst.classList.add("goalsAgainst");

    const goalDifference = teamCard.appendChild(document.createElement("p"));
    goalDifference.classList.add("goalDifference");

    const points = teamCard.appendChild(document.createElement("p"));
    points.classList.add("points");

    position.innerText = team.position;
    crest.setAttribute("src", team.crest);
    name.innerText = team.team;
    played.innerText = team.playedGames;
    won.innerText = team.won;
    draw.innerText = team.draw;
    lost.innerText = team.lost;
    goalsFor.innerText = team.goalsFor;
    goalsAgainst.innerText = team.goalsAgainst;
    goalDifference.innerText = team.goalDifference;
    points.innerText = team.points;

    console.log("Standings parsed in script.js");
  });
}

function parseTopGoalScorersJSON(jsonResponse){
  competitionPanelFlag = false;
  console.log("competition flag false");
  document.querySelectorAll(".standings-item").forEach((item) => item.remove());
  document.querySelectorAll(".no-card-content-panel2").forEach((item) => item.remove());
  document.querySelectorAll(".top-goal-scorers-item").forEach((item) => item.remove());

  if (Array.isArray(jsonResponse) && jsonResponse.length === 0){
    const noCardContent = document.createElement("p")
    noCardContent.classList.add("no-card-content-panel2");
    noCardContent.innerText = "Unavialable";
    document.getElementById("top-goal-scorers").appendChild(noCardContent);
  }

  jsonResponse.forEach(player => {
    const playerCard = document.createElement("li");
    playerCard.classList.add("top-goal-scorers-item");
    document.getElementById("top-goal-scorers").appendChild(playerCard);

    const crest = playerCard.appendChild(document.createElement("img"));
    crest.classList.add("team-crest");

    const playerName = playerCard.appendChild(document.createElement("p"));
    playerName.classList.add("player-name");

    const goals = playerCard.appendChild(document.createElement("p"));
    goals.classList.add("goals");

    const penalties = playerCard.appendChild(document.createElement("p"));
    penalties.classList.add("penalties");

    crest.setAttribute("src", player.crest);
    playerName.innerText = player.playerName;
    goals.innerText = player.goals;
    penalties.innerText = player.penalties;
  })
}

async function getTodaysMatches() {
  try {
    const request = await fetch("/todaysMatches", {
      headers: { "x-localDate": new Date().toLocaleDateString("en-CA") },
    });
    const response = await request.json();
    parseTodaysMatchesJSON(response);
  } catch (error) {
    console.log(error);
  }
}

async function getFixtures() {
  try {
    const request = await fetch("/fixtures");
    const response = await request.json();
    console.log(response);
    parseFixturesJSON(response);
  } catch (error) {
    console.log(error.message);
  }
}

async function getResults() {
  try {
    const request = await fetch("/results");
    const response = await request.json();
    console.log(response);
    parseResultsJSON(response);
  } catch (error) {
    console.log("get results error: " + error.message);
  }
}

async function getStandings() {
  try {
    const request = await fetch("/standings");
    const response = await request.json();
    console.log(Array.isArray(response));
    parseStandingsJSON(response);
  } catch (error) {
    console.log(error.message);
  }
}

async function getTopGoalScorers() {
  try {
    const request = await fetch("/topGoalScorers");
    const response = await request.json();
    console.log(response);
    parseTopGoalScorersJSON(response)
  } catch (error) {
    console.log(error.message);
  }
}

getTodaysMatches();
setInterval(function(){
  const todaysMatches = setInterval(getTodaysMatches, 60000);
  const standings = setInterval(getStandings, 60000);

  if(matchesPanelFlag == false){
    clearInterval(todaysMatches);
  }
  if(competitionPanelFlag = false){
    clearInterval(standings)
  }
}, 60000)


document
  .getElementById("todays-matches-btn")
  .addEventListener("click", getTodaysMatches);

document.getElementById("fixtures-btn").addEventListener("click", getFixtures);

document.getElementById("results-btn").addEventListener("click", getResults);

document
  .getElementById("standings-btn")
  .addEventListener("click", getStandings);

document
  .getElementById("top-goal-scorers-btn")
  .addEventListener("click", getTopGoalScorers);
