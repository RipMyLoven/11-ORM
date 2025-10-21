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
    public class KontaktandmedController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public KontaktandmedController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Kontaktandmed
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Kontaktandmed>>> GetKontaktandmeds()
        {
            return await _context.Kontaktandmeds.ToListAsync();
        }

        // GET: api/Kontaktandmed/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Kontaktandmed>> GetKontaktandmed(int id)
        {
            var kontaktandmed = await _context.Kontaktandmeds.FindAsync(id);

            if (kontaktandmed == null)
            {
                return NotFound();
            }

            return kontaktandmed;
        }

        // PUT: api/Kontaktandmed/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutKontaktandmed(int id, Kontaktandmed kontaktandmed)
        {
            if (id != kontaktandmed.Id)
            {
                return BadRequest();
            }

            _context.Entry(kontaktandmed).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!KontaktandmedExists(id))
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

        // POST: api/Kontaktandmed
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Kontaktandmed>> PostKontaktandmed(Kontaktandmed kontaktandmed)
        {
            _context.Kontaktandmeds.Add(kontaktandmed);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetKontaktandmed", new { id = kontaktandmed.Id }, kontaktandmed);
        }

        // DELETE: api/Kontaktandmed/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteKontaktandmed(int id)
        {
            var kontaktandmed = await _context.Kontaktandmeds.FindAsync(id);
            if (kontaktandmed == null)
            {
                return NotFound();
            }

            _context.Kontaktandmeds.Remove(kontaktandmed);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool KontaktandmedExists(int id)
        {
            return _context.Kontaktandmeds.Any(e => e.Id == id);
        }
    }
}
