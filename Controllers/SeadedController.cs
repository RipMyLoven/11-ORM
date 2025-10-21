using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using _11_ORM.Data;
using _11_ORM.Models;

namespace _11_ORM.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SeadedController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public SeadedController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Seaded
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Seade>>> GetSeades()
        {
            return await _context.Seades.ToListAsync();
        }

        // GET: api/Seaded/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Seade>> GetSeade(int id)
        {
            var seade = await _context.Seades.FindAsync(id);

            if (seade == null)
            {
                return NotFound();
            }

            return seade;
        }

        // PUT: api/Seaded/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutSeade(int id, Seade seade)
        {
            if (id != seade.Id)
            {
                return BadRequest();
            }

            if (seade.JargmineHooldusaeg < DateTime.Now)
            {
                return BadRequest("Hoodlusaeg ei saa olla minevikus");
            }

            if (seade.Jaakmaksumus > seade.Soetusmaksumus)
            {
                return BadRequest("J‰‰kmaksumus ei tohi olla suurem kui seotusmaksumus");
            }

            _context.Entry(seade).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!SeadeExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Seaded
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Seade>> PostSeade(Seade seade)
        {
            if (seade.JargmineHooldusaeg < DateTime.Now)
            {
                return BadRequest("Hoodlusaeg ei saa olla minevikus");
            }

            if (seade.Jaakmaksumus > seade.Soetusmaksumus)
            {
                return BadRequest("J‰‰kmaksumus ei tohi olla suurem kui seotusmaksumus");
            }

            _context.Seades.Add(seade);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetSeade", new { id = seade.Id }, seade);
        }

        // DELETE: api/Seaded/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSeade(int id)
        {
            var seade = await _context.Seades.FindAsync(id);
            if (seade == null)
            {
                return NotFound();
            }

            _context.Seades.Remove(seade);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool SeadeExists(int id)
        {
            return _context.Seades.Any(e => e.Id == id);
        }
    }
}
